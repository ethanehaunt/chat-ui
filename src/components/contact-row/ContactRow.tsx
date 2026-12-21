import React from 'react';
import { Avatar } from '@/components/avatar';
import { OnlineDot } from '@/components/online-dot';
import { formatTime } from '@/utils/formatTime';
import type { Contact } from '@/types';
import styles from './contact-row.module.css';

interface ContactRowProps {
  contact: Contact;
  isSelected: boolean;
  isOnline: boolean;
  onClick: () => void;
}

export const ContactRow: React.FC<ContactRowProps> = ({
  contact,
  isSelected,
  isOnline,
  onClick,
}) => (
  <button
    type="button"
    className={`${styles.row} ${isSelected ? styles.selected : ''}`}
    onClick={onClick}
  >
    <div className={styles.avatarWrapper}>
      <Avatar username={contact.username} size="md" />
    </div>
    <div className={styles.info}>
      <div className={styles.topLine}>
        <span className={styles.username}>
          {contact.username}
          {isOnline && (
            <span className={styles.onlineDot}>
              <OnlineDot />
            </span>
          )}
        </span>
        {contact.lastMessageTime && (
          <span className={styles.time}>
            {formatTime(contact.lastMessageTime)}
          </span>
        )}
      </div>
      {contact.lastMessage && (
        <p className={styles.preview}>{contact.lastMessage}</p>
      )}
    </div>
  </button>
);
