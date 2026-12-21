export interface User {
  id: string;
  username: string;
  email: string;
}

export interface Contact {
  id: string;
  username: string;
  email: string;
  about?: string;
  lastMessage?: string;
  lastMessageTime?: number;
}

export interface Message {
  id: string;
  senderId: string;
  recipientId: string;
  content: string;
  timestamp: number;
  status: MessageStatus;
}

export type MessageStatus = 'sending' | 'sent' | 'delivered' | 'read' | 'queued';

export type BubbleDirection = 'in' | 'out';

export type AvatarSize = 'sm' | 'md' | 'lg';

export interface AuthCredentials {
  username: string;
  password: string;
}

export interface SignupCredentials extends AuthCredentials {
  email: string;
}

export interface AuthResponse {
  user: User;
  token: string;
}

export interface SocketError {
  code: string;
  message: string;
}
