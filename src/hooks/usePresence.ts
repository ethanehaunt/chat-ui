import { usePresenceStore } from '@/stores/presenceStore';

/**
 * Convenience hook exposing online/typing status for a given user.
 */
export function usePresence(userId: string) {
  const isOnline = usePresenceStore((s) => s.onlineUsers.has(userId));
  const isTyping = usePresenceStore((s) => s.typingUsers.has(userId));
  return { isOnline, isTyping };
}
