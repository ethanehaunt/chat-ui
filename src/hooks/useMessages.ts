import { useCallback, useEffect, useRef } from 'react';
import { useChatStore } from '@/stores/chatStore';
import { useAuthStore } from '@/stores/authStore';
import { getSocket } from '@/services/socket';
import { SOCKET_EVENTS } from '@/constants/events';
import type { Message } from '@/types';

/**
 * Provides messages for the active contact, a send function,
 * and a ref to auto-scroll the message container.
 */
export function useMessages() {
  const activeContactId = useChatStore((s) => s.activeContactId);
  const messages = useChatStore((s) =>
    activeContactId ? (s.messages[activeContactId] ?? []) : [],
  );
  const addMessage = useChatStore((s) => s.addMessage);
  const user = useAuthStore((s) => s.user);
  const scrollRef = useRef<HTMLDivElement>(null);

  /* Auto-scroll to bottom when messages change */
  useEffect(() => {
    const el = scrollRef.current;
    if (el) {
      el.scrollTop = el.scrollHeight;
    }
  }, [messages]);

  const sendMessage = useCallback(
    (content: string) => {
      if (!activeContactId || !user || !content.trim()) return;

      const message: Message = {
        id: crypto.randomUUID(),
        senderId: user.id,
        recipientId: activeContactId,
        content: content.trim(),
        timestamp: Date.now(),
        status: 'sending',
      };

      addMessage(activeContactId, message);

      /* Emit via socket if connected, otherwise message stays local */
      const socket = getSocket();
      if (socket?.connected) {
        socket.emit(SOCKET_EVENTS.MESSAGE_SEND, {
          recipientId: activeContactId,
          content: message.content,
          messageId: message.id,
        });
      }
    },
    [activeContactId, user, addMessage],
  );

  return { messages, sendMessage, scrollRef };
}
