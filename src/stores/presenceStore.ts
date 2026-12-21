import { create } from 'zustand';

interface PresenceState {
  onlineUsers: Set<string>;
  typingUsers: Set<string>;
  setOnline: (userId: string) => void;
  setOffline: (userId: string) => void;
  setTyping: (userId: string) => void;
  clearTyping: (userId: string) => void;
  isOnline: (userId: string) => boolean;
  isTyping: (userId: string) => boolean;
}

export const usePresenceStore = create<PresenceState>((set, get) => ({
  onlineUsers: new Set<string>(),
  typingUsers: new Set<string>(),

  setOnline: (userId) =>
    set((state) => {
      const next = new Set(state.onlineUsers);
      next.add(userId);
      return { onlineUsers: next };
    }),

  setOffline: (userId) =>
    set((state) => {
      const next = new Set(state.onlineUsers);
      next.delete(userId);
      return { onlineUsers: next };
    }),

  setTyping: (userId) =>
    set((state) => {
      const next = new Set(state.typingUsers);
      next.add(userId);
      return { typingUsers: next };
    }),

  clearTyping: (userId) =>
    set((state) => {
      const next = new Set(state.typingUsers);
      next.delete(userId);
      return { typingUsers: next };
    }),

  isOnline: (userId) => get().onlineUsers.has(userId),
  isTyping: (userId) => get().typingUsers.has(userId),
}));
