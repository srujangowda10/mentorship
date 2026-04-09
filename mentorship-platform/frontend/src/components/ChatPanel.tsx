"use client";

import { useState } from "react";

type Message = { sender: string; text: string };

type Props = {
  messages: Message[];
  onSend: (message: string) => void;
};

export default function ChatPanel({ messages, onSend }: Props) {
  const [draft, setDraft] = useState("");

  function send() {
    const value = draft.trim();
    if (!value) return;
    onSend(value);
    setDraft("");
  }

  return (
    <div className="card p-3 h-[420px] flex flex-col">
      <div className="text-sm font-medium mb-2">Session Chat</div>
      <div className="flex-1 overflow-y-auto rounded border border-amber-100 bg-white p-2 space-y-2">
        {messages.map((m, i) => (
          <div key={`${m.sender}-${i}`} className="text-sm">
            <span className="font-semibold text-accent">{m.sender}:</span> {m.text}
          </div>
        ))}
      </div>
      <div className="mt-2 flex gap-2">
        <input
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          placeholder="Type a message..."
          className="flex-1 rounded border border-amber-200 px-3 py-2"
        />
        <button onClick={send} className="rounded bg-accent text-white px-3 py-2">
          Send
        </button>
      </div>
    </div>
  );
}

