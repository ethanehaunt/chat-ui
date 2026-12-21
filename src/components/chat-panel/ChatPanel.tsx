import React from 'react';
import { Avatar } from '@/components/avatar';
import { OnlineDot } from '@/components/online-dot';
import { MessageBubble } from '@/components/message-bubble';
import { TypingDots } from '@/components/typing-dots';
import { ChatInput } from '@/components/chat-input';
import { useMessages } from '@/hooks/useMessages';
import { useAuthStore } from '@/stores/authStore';
import { useChatStore } from '@/stores/chatStore';
import { usePresenceStore } from '@/stores/presenceStore';
import styles from './chat-panel.module.css';

interface ChatPanelProps {
  /** Show back chevron on mobile */
  onBack?: () => void;
}

export const ChatPanel: React.FC<ChatPanelProps> = ({ onBack }) => {
  const { messages, sendMessage, scrollRef } = useMessages();
  const user = useAuthStore((s) => s.user);
  const activeContactId = useChatStore((s) => s.activeContactId);
  const contacts = useChatStore((s) => s.contacts);
  const isOnline = usePresenceStore((s) =>
    activeContactId ? s.onlineUsers.has(activeContactId) : false,
  );
  const isTyping = usePresenceStore((s) =>
    activeContactId ? s.typingUsers.has(activeContactId) : false,
  );

  const contact = contacts.find((c) => c.id === activeContactId);
  if (!contact) return null;

  return (
    <div className={styles.panel}>
      {/* Header */}
      <div className={styles.header}>
        {onBack && (
          <button
            type="button"
            className={styles.backBtn}
            onClick={onBack}
            aria-label="Back"
          >
            {/* Bare chevron-left icon */}
            <svg
              width={20}
              height={20}
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="m15 18-6-6 6-6" />
            </svg>
          </button>
        )}
        <Avatar username={contact.username} size="sm" />
        <div className={styles.headerInfo}>
          <span className={styles.headerName}>{contact.username}</span>
          {isOnline && <OnlineDot />}
        </div>
      </div>

      {/* Messages */}
      <div ref={scrollRef} className={styles.messages}>
        {messages.map((msg) => (
          <MessageBubble
            key={msg.id}
            content={msg.content}
            timestamp={msg.timestamp}
            direction={msg.senderId === user?.id ? 'out' : 'in'}
          />
        ))}
        {isTyping && <TypingDots />}
      </div>

      {/* Input */}
      <ChatInput onSend={sendMessage} />
    </div>
  );
};
