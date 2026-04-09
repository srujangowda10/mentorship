export type Role = "MENTOR" | "STUDENT";

export type AuthPayload = {
  email: string;
  password: string;
  role?: Role;
};

export type SessionDto = {
  id: string;
  mentorId: string;
  studentId: string | null;
  status: "CREATED" | "ACTIVE" | "ENDED";
  createdAt: string;
};

export type CodeSyncMessage = {
  sessionId: string;
  userId: string;
  language: string;
  code: string;
  clientTimestamp: number;
};

export type ChatMessage = {
  sessionId: string;
  senderId: string;
  message: string;
};

export type SignalMessage = {
  sessionId: string;
  fromUserId: string;
  toUserId: string;
  type: "offer" | "answer" | "ice-candidate";
  payload: string;
};

