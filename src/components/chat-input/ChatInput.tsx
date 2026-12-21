import React, { useCallback, useRef, useState } from 'react';
import { SendIcon } from '@/components/send-icon';
import styles from './chat-input.module.css';

interface ChatInputProps {
  onSend: (message: string) => void;
  onTyping?: () => void;
}

export const ChatInput: React.FC<ChatInputProps> = ({ onSend, onTyping }) => {
  const [text, setText] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  const handleSend = useCallback(() => {
    const trimmed = text.trim();
    if (!trimmed) return;
    onSend(trimmed);
    setText('');
    inputRef.current?.focus();
  }, [text, onSend]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setText(e.target.value);
    onTyping?.();
  };

  return (
    <div className={styles.wrapper}>
      <input
        ref={inputRef}
        type="text"
        value={text}
        onChange={handleChange}
        onKeyDown={handleKeyDown}
        placeholder="Type a message"
        className={styles.input}
      />
      <button
        type="button"
        onClick={handleSend}
        className={styles.sendBtn}
        aria-label="Send message"
        disabled={!text.trim()}
      >
        <SendIcon />
      </button>
    </div>
  );
};
