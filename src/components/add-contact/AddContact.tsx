import React, { useState, useEffect, useRef } from 'react';
import { useChatStore } from '@/stores/chatStore';
import { addContact } from '@/services/api';
import { logger } from '@/utils/logger';
import styles from './add-contact.module.css';

interface AddContactProps {
  onClose: () => void;
}

/**
 * Popup to add a new contact by username.
 * Calls POST /api/v1/contacts on the backend, which resolves
 * the username to an account_id and creates the contact.
 */
export const AddContact: React.FC<AddContactProps> = ({ onClose }) => {
  const [username, setUsername] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const overlayRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const contacts = useChatStore((s) => s.contacts);
  const setContacts = useChatStore((s) => s.setContacts);

  /* Auto-focus the input on mount */
  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  /* Close on Escape */
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [onClose]);

  /* Close on click outside the card */
  const handleOverlayClick = (e: React.MouseEvent) => {
    if (e.target === overlayRef.current) onClose();
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    const trimmed = username.trim().toLowerCase();
    if (!trimmed) {
      setError('Enter a username');
      return;
    }

    /* Check if already in the local contact list */
    const alreadyAdded = contacts.some(
      (c) => c.username.toLowerCase() === trimmed,
    );
    if (alreadyAdded) {
      setError('Already in your contacts');
      return;
    }

    setIsSubmitting(true);

    try {
      /* Call the backend — POST /api/v1/contacts { username } */
      const newContact = await addContact(trimmed);

      /* Add to local store */
      setContacts([...contacts, newContact]);
      setSuccess(`${newContact.username} added`);
      setUsername('');

      /* Auto-close after a brief moment */
      setTimeout(onClose, 800);
    } catch (err) {
      const message =
        err instanceof Error ? err.message : 'Failed to add contact';
      setError(message);
      logger.error('Add contact failed', err);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div
      ref={overlayRef}
      className={styles.overlay}
      onClick={handleOverlayClick}
    >
      <div className={styles.card}>
        <div className={styles.header}>
          <span className={styles.headerTitle}>Add contact</span>
          <button
            type="button"
            className={styles.iconBtn}
            onClick={onClose}
            aria-label="Close"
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
              <path d="M18 6 6 18M6 6l12 12" />
            </svg>
          </button>
        </div>

        <form className={styles.form} onSubmit={handleSubmit}>
          <div className={styles.fieldGroup}>
            <label htmlFor="add-username" className={styles.label}>
              Username
            </label>
            <input
              ref={inputRef}
              id="add-username"
              type="text"
              className={styles.input}
              placeholder="Enter username"
              value={username}
              onChange={(e) => {
                setUsername(e.target.value);
                setError('');
                setSuccess('');
              }}
              disabled={isSubmitting}
            />
            {error && <span className={styles.error}>{error}</span>}
            {success && <span className={styles.success}>{success}</span>}
          </div>
          <button
            type="submit"
            className={styles.addBtn}
            disabled={!username.trim() || isSubmitting}
          >
            {isSubmitting ? 'Adding...' : 'Add'}
          </button>
        </form>
      </div>
    </div>
  );
};
