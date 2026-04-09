"use client";

import { useEffect, useRef } from "react";

type Props = {
  localStream: MediaStream | null;
  remoteStream: MediaStream | null;
};

export default function VideoPanel({ localStream, remoteStream }: Props) {
  const localRef = useRef<HTMLVideoElement | null>(null);
  const remoteRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    if (localRef.current && localStream) {
      localRef.current.srcObject = localStream;
    }
  }, [localStream]);

  useEffect(() => {
    if (remoteRef.current && remoteStream) {
      remoteRef.current.srcObject = remoteStream;
    }
  }, [remoteStream]);

  return (
    <div className="card p-3">
      <div className="text-sm font-medium mb-2">Video Call</div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
        <video ref={localRef} autoPlay muted playsInline className="w-full rounded bg-black h-48" />
        <video ref={remoteRef} autoPlay playsInline className="w-full rounded bg-black h-48" />
      </div>
    </div>
  );
}

