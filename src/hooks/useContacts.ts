import { useEffect, useMemo, useState } from 'react';
import { useChatStore } from '@/stores/chatStore';
import { useAuthStore } from '@/stores/authStore';
import { fetchContacts } from '@/services/api';
import { logger } from '@/utils/logger';

/**
 * Fetches contacts from the API on mount and provides
 * a local search/filter capability over the loaded list.
 */
export function useContacts() {
  const contacts = useChatStore((s) => s.contacts);
  const setContacts = useChatStore((s) => s.setContacts);
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);
  const [searchQuery, setSearchQuery] = useState('');

  /* Fetch contacts from the API when authenticated */
  useEffect(() => {
    if (!isAuthenticated) return;

    let cancelled = false;

    const load = async () => {
      try {
        const data = await fetchContacts();
        if (!cancelled) setContacts(data);
      } catch (err) {
        logger.error('Failed to fetch contacts', err);
      }
    };

    load();
    return () => { cancelled = true; };
  }, [isAuthenticated, setContacts]);

  const filteredContacts = useMemo(() => {
    if (!searchQuery.trim()) return contacts;
    const q = searchQuery.toLowerCase();
    return contacts.filter(
      (c) =>
        c.username.toLowerCase().includes(q) ||
        c.lastMessage?.toLowerCase().includes(q),
    );
  }, [contacts, searchQuery]);

  return { contacts: filteredContacts, searchQuery, setSearchQuery };
}
