import { useEffect } from 'react';
import { connect, disconnect } from '@/services/socket';
import { useAuthStore } from '@/stores/authStore';
import { useChatStore } from '@/stores/chatStore';
import { usePresenceStore } from '@/stores/presenceStore';
import { SOCKET_EVENTS } from '@/constants/events';
import type { Message } from '@/types';

/**
 * Manages socket lifecycle: connect on login, disconnect on logout.
 * Subscribes to incoming messages, typing, and presence events,
 * updating the relevant stores.
 */
export function useSocket(): void {
  const token = useAuthStore((s) => s.token);
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);
  const addMessage = useChatStore((s) => s.addMessage);
  const updateMessageStatus = useChatStore((s) => s.updateMessageStatus);
  const { setOnline, setOffline, setTyping, clearTyping } = usePresenceStore();

  useEffect(() => {
    if (!isAuthenticated || !token) {
      disconnect();
      return;
    }

    const socket = connect(token);

    socket.on(SOCKET_EVENTS.MESSAGE_INCOMING, (message: Message) => {
      addMessage(message.senderId, message);
    });

    socket.on(
      SOCKET_EVENTS.MESSAGE_DELIVERED,
      ({ contactId, messageId }: { contactId: string; messageId: string }) => {
        updateMessageStatus(contactId, messageId, 'delivered');
      },
    );

    socket.on(
      SOCKET_EVENTS.MESSAGE_READ,
      ({ contactId, messageId }: { contactId: string; messageId: string }) => {
        updateMessageStatus(contactId, messageId, 'read');
      },
    );

    socket.on(
      SOCKET_EVENTS.MESSAGE_QUEUED,
      ({ contactId, messageId }: { contactId: string; messageId: string }) => {
        updateMessageStatus(contactId, messageId, 'queued');
      },
    );

    socket.on(SOCKET_EVENTS.TYPING_START, ({ userId }: { userId: string }) => {
      setTyping(userId);
    });

    socket.on(SOCKET_EVENTS.TYPING_STOP, ({ userId }: { userId: string }) => {
      clearTyping(userId);
    });

    /* Presence events (convention: server emits these on user connect/disconnect) */
    socket.on('presence:online', ({ userId }: { userId: string }) => {
      setOnline(userId);
    });

    socket.on('presence:offline', ({ userId }: { userId: string }) => {
      setOffline(userId);
    });

    return () => {
      disconnect();
    };
  }, [
    token,
    isAuthenticated,
    addMessage,
    updateMessageStatus,
    setOnline,
    setOffline,
    setTyping,
    clearTyping,
  ]);
}
