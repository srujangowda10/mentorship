"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { Client } from "@stomp/stompjs";
import SockJS from "sockjs-client";
import { endSession, getMessages, getSession } from "@/lib/api";
import { getCurrentUser, getToken } from "@/lib/auth";
import { ChatMessage, CodeSyncMessage, SignalMessage } from "@/lib/types";
import CodeEditorPanel from "@/components/CodeEditorPanel";
import ChatPanel from "@/components/ChatPanel";
import VideoPanel from "@/components/VideoPanel";

const WS_URL = process.env.NEXT_PUBLIC_WS_BASE_URL ?? "http://localhost:8080/ws";

export default function SessionRoomPage() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const sessionId = params.id;
  const [code, setCode] = useState("// Start coding with your partner...");
  const [messages, setMessages] = useState<{ sender: string; text: string }[]>([]);
  const [status, setStatus] = useState("Connecting...");
  const [localStream, setLocalStream] = useState<MediaStream | null>(null);
  const [remoteStream, setRemoteStream] = useState<MediaStream | null>(null);
  const [userId, setUserId] = useState("");
  const clientRef = useRef<Client | null>(null);
  const peerRef = useRef<RTCPeerConnection | null>(null);
  const codePublishTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const currentUser = useMemo(() => getCurrentUser(), []);

  useEffect(() => {
    if (!getToken()) {
      router.push("/");
      return;
    }

    const generatedUserId = crypto.randomUUID();
    setUserId(generatedUserId);

    getSession(sessionId).catch(() => {
      setStatus("Failed to load session");
    });
    getMessages(sessionId)
      .then((items) => {
        setMessages(items.map((item) => ({ sender: item.senderId.slice(0, 8), text: item.message })));
      })
      .catch(() => null);

    const client = new Client({
      webSocketFactory: () => new SockJS(WS_URL),
      reconnectDelay: 2000,
      onConnect: () => {
        setStatus("Connected");
        client.subscribe(`/topic/session/${sessionId}/code`, (frame) => {
          const data = JSON.parse(frame.body) as CodeSyncMessage;
          if (data.userId !== generatedUserId) {
            setCode(data.code);
          }
        });
        client.subscribe(`/topic/session/${sessionId}/chat`, (frame) => {
          const data = JSON.parse(frame.body) as ChatMessage;
          setMessages((prev) => [...prev, { sender: data.senderId.slice(0, 8), text: data.message }]);
        });
        client.subscribe(`/topic/session/${sessionId}/signal`, async (frame) => {
          const data = JSON.parse(frame.body) as SignalMessage;
          const isForMe = data.toUserId === generatedUserId || data.toUserId === "broadcast";
          if (data.fromUserId === generatedUserId || !isForMe) return;
          await handleSignal(data);
        });
        void initMediaAndPeer(generatedUserId, client);
      },
      onStompError: () => setStatus("WebSocket error")
    });

    client.activate();
    clientRef.current = client;

    return () => {
      client.deactivate();
      peerRef.current?.close();
      localStream?.getTracks().forEach((t) => t.stop());
      if (codePublishTimeoutRef.current) {
        clearTimeout(codePublishTimeoutRef.current);
      }
    };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [router, sessionId]);

  async function initMediaAndPeer(myUserId: string, client: Client) {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: true });
      setLocalStream(stream);

      const peer = new RTCPeerConnection({
        iceServers: [{ urls: "stun:stun.l.google.com:19302" }]
      });
      peerRef.current = peer;

      stream.getTracks().forEach((track) => peer.addTrack(track, stream));

      const incoming = new MediaStream();
      setRemoteStream(incoming);
      peer.ontrack = (event) => {
        event.streams[0].getTracks().forEach((track) => incoming.addTrack(track));
      };

      peer.onicecandidate = (event) => {
        if (!event.candidate) return;
        const msg: SignalMessage = {
          sessionId,
          fromUserId: myUserId,
          toUserId: "broadcast",
          type: "ice-candidate",
          payload: JSON.stringify(event.candidate)
        };
        client.publish({ destination: "/app/signal", body: JSON.stringify(msg) });
      };

      const offer = await peer.createOffer();
      await peer.setLocalDescription(offer);
      const offerMsg: SignalMessage = {
        sessionId,
        fromUserId: myUserId,
        toUserId: "broadcast",
        type: "offer",
        payload: JSON.stringify(offer)
      };
      client.publish({ destination: "/app/signal", body: JSON.stringify(offerMsg) });
    } catch {
      setStatus("Camera/mic permission denied");
    }
  }

  async function handleSignal(signal: SignalMessage) {
    const peer = peerRef.current;
    const client = clientRef.current;
    if (!peer || !client) return;

    if (signal.type === "offer") {
      const offer = JSON.parse(signal.payload);
      await peer.setRemoteDescription(new RTCSessionDescription(offer));
      const answer = await peer.createAnswer();
      await peer.setLocalDescription(answer);
      const answerMessage: SignalMessage = {
        sessionId,
        fromUserId: userId,
        toUserId: signal.fromUserId,
        type: "answer",
        payload: JSON.stringify(answer)
      };
      client.publish({ destination: "/app/signal", body: JSON.stringify(answerMessage) });
    } else if (signal.type === "answer") {
      const answer = JSON.parse(signal.payload);
      await peer.setRemoteDescription(new RTCSessionDescription(answer));
    } else if (signal.type === "ice-candidate") {
      const candidate = JSON.parse(signal.payload);
      await peer.addIceCandidate(new RTCIceCandidate(candidate));
    }
  }

  function sendCode(nextCode: string) {
    setCode(nextCode);
    if (codePublishTimeoutRef.current) {
      clearTimeout(codePublishTimeoutRef.current);
    }
    codePublishTimeoutRef.current = setTimeout(() => {
      const client = clientRef.current;
      if (!client?.connected) return;
      const payload: CodeSyncMessage = {
        sessionId,
        userId,
        language: "javascript",
        code: nextCode,
        clientTimestamp: Date.now()
      };
      client.publish({ destination: "/app/code", body: JSON.stringify(payload) });
    }, 120);
  }

  function sendChat(message: string) {
    const client = clientRef.current;
    if (!client?.connected) return;
    const payload: ChatMessage = {
      sessionId,
      senderId: userId,
      message
    };
    client.publish({ destination: "/app/chat", body: JSON.stringify(payload) });
  }

  async function leaveSession() {
    await endSession(sessionId).catch(() => null);
    router.push("/dashboard");
  }

  return (
    <main className="min-h-screen p-4 md:p-8">
      <div className="max-w-7xl mx-auto space-y-4">
        <div className="card p-4 flex flex-col md:flex-row md:items-center md:justify-between gap-2">
          <div>
            <h1 className="text-xl font-bold">Live Session Room</h1>
            <p className="text-sm text-slate-600">Session: {sessionId}</p>
            <p className="text-sm text-slate-600">
              User: {currentUser.email || "anonymous"} | Status: {status}
            </p>
          </div>
          <button onClick={leaveSession} className="rounded-lg border border-red-300 text-red-700 px-3 py-2">
            End / Leave Session
          </button>
        </div>

        <VideoPanel localStream={localStream} remoteStream={remoteStream} />
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
          <div className="xl:col-span-2">
            <CodeEditorPanel code={code} onChange={sendCode} />
          </div>
          <div>
            <ChatPanel messages={messages} onSend={sendChat} />
          </div>
        </div>
      </div>
    </main>
  );
}
