import React from 'react';
import styles from './empty-state.module.css';

/** Shown when no conversation is selected on desktop. */
export const EmptyState: React.FC = () => (
  <div className={styles.wrapper}>
    <svg
      width={48}
      height={48}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={styles.icon}
    >
      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
    </svg>
    <p className={styles.text}>Select a conversation to start chatting</p>
  </div>
);
