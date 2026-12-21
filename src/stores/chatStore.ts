import { create } from 'zustand';
import type { Contact, Message } from '@/types';

interface ChatState {
  contacts: Contact[];
  activeContactId: string | null;
  messages: Record<string, Message[]>;
  setContacts: (contacts: Contact[]) => void;
  setActiveContact: (id: string | null) => void;
  addMessage: (contactId: string, message: Message) => void;
  setMessages: (contactId: string, messages: Message[]) => void;
  updateMessageStatus: (
    contactId: string,
    messageId: string,
    status: Message['status'],
  ) => void;
}

export const useChatStore = create<ChatState>((set) => ({
  contacts: [],
  activeContactId: null,
  messages: {},

  setContacts: (contacts) => set({ contacts }),

  setActiveContact: (id) => set({ activeContactId: id }),

  addMessage: (contactId, message) =>
    set((state) => ({
      messages: {
        ...state.messages,
        [contactId]: [...(state.messages[contactId] ?? []), message],
      },
      /* Update last message preview on the contact */
      contacts: state.contacts.map((c) =>
        c.id === contactId
          ? { ...c, lastMessage: message.content, lastMessageTime: message.timestamp }
          : c,
      ),
    })),

  setMessages: (contactId, messages) =>
    set((state) => ({
      messages: { ...state.messages, [contactId]: messages },
    })),

  updateMessageStatus: (contactId, messageId, status) =>
    set((state) => ({
      messages: {
        ...state.messages,
        [contactId]: (state.messages[contactId] ?? []).map((m) =>
          m.id === messageId ? { ...m, status } : m,
        ),
      },
    })),
}));
