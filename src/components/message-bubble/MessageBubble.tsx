import React from 'react';
import { formatMessageTime } from '@/utils/formatTime';
import type { BubbleDirection } from '@/types';
import styles from './message-bubble.module.css';

interface MessageBubbleProps {
  content: string;
  timestamp: number;
  direction: BubbleDirection;
}

export const MessageBubble: React.FC<MessageBubbleProps> = ({
  content,
  timestamp,
  direction,
}) => {
  const isOut = direction === 'out';

  return (
    <div className={`flex ${isOut ? 'justify-end' : 'justify-start'} mb-2`}>
      <div>
        <div
          className={
            isOut ? styles.bubbleOut : styles.bubbleIn
          }
        >
          {content}
        </div>
        <p
          className={`text-[10px] text-gray-400 mt-0.5 ${
            isOut ? 'text-right' : 'text-left'
          }`}
        >
          {formatMessageTime(timestamp)}
        </p>
      </div>
    </div>
  );
};
