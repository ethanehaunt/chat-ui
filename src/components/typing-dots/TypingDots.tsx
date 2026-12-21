import React from 'react';
import styles from './typing-dots.module.css';

/** Three bouncing dots in a grey bubble, iMessage-style typing indicator. */
export const TypingDots: React.FC = () => (
  <div className="flex justify-start mb-2">
    <div className={styles.bubble}>
      <span className={styles.dot} style={{ animationDelay: '0ms' }} />
      <span className={styles.dot} style={{ animationDelay: '150ms' }} />
      <span className={styles.dot} style={{ animationDelay: '300ms' }} />
    </div>
  </div>
);
