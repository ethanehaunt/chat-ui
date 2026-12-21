import React, { useState } from 'react';
import { SearchBar } from '@/components/search-bar';
import { ContactRow } from '@/components/contact-row';
import { AddContact } from '@/components/add-contact';
import { useContacts } from '@/hooks/useContacts';
import { useChatStore } from '@/stores/chatStore';
import { usePresenceStore } from '@/stores/presenceStore';
import { APP_NAME } from '@/constants/config';
import styles from './contact-list.module.css';

interface ContactListProps {
  onOpenProfile: () => void;
}

export const ContactList: React.FC<ContactListProps> = ({ onOpenProfile }) => {
  const { contacts, searchQuery, setSearchQuery } = useContacts();
  const activeContactId = useChatStore((s) => s.activeContactId);
  const setActiveContact = useChatStore((s) => s.setActiveContact);
  const onlineUsers = usePresenceStore((s) => s.onlineUsers);
  const [showAddContact, setShowAddContact] = useState(false);

  return (
    <aside className={styles.sidebar}>
      {/* Header row */}
      <div className={styles.header}>
        <h1 className={styles.title}>{APP_NAME}</h1>
        <div className={styles.headerIcons}>
          {/* Add contact — bare + icon */}
          <button
            type="button"
            className={styles.iconBtn}
            aria-label="Add contact"
            onClick={() => setShowAddContact(true)}
          >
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
              <path d="M12 5v14M5 12h14" />
            </svg>
          </button>
          {/* Profile — bare user icon */}
          <button
            type="button"
            className={styles.iconBtn}
            aria-label="Profile"
            onClick={onOpenProfile}
          >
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
              <circle cx="12" cy="8" r="4" />
              <path d="M20 21a8 8 0 0 0-16 0" />
            </svg>
          </button>
        </div>
      </div>

      {/* Search */}
      <div className={styles.searchWrapper}>
        <SearchBar value={searchQuery} onChange={setSearchQuery} />
      </div>

      {/* Contact rows */}
      <div className={styles.list}>
        {contacts.map((contact) => (
          <ContactRow
            key={contact.id}
            contact={contact}
            isSelected={contact.id === activeContactId}
            isOnline={onlineUsers.has(contact.id)}
            onClick={() => setActiveContact(contact.id)}
          />
        ))}
      </div>

      {/* Add contact popup */}
      {showAddContact && (
        <AddContact onClose={() => setShowAddContact(false)} />
      )}
    </aside>
  );
};
