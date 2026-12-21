import React, { useState } from 'react';
import { ContactList } from '@/components/contact-list';
import { ChatPanel } from '@/components/chat-panel';
import { EmptyState } from '@/components/empty-state';
import { ProfilePopup } from '@/components/profile-popup';
import { useMediaQuery } from '@/hooks/useMediaQuery';
import { useSocket } from '@/hooks/useSocket';
import { useAuth } from '@/hooks/useAuth';
import { useChatStore } from '@/stores/chatStore';
import { SIDEBAR_WIDTH_PX } from '@/constants/config';
import styles from './chat.module.css';

export const ChatPage: React.FC = () => {
  const isMobile = useMediaQuery();
  const { logout } = useAuth();
  const activeContactId = useChatStore((s) => s.activeContactId);
  const setActiveContact = useChatStore((s) => s.setActiveContact);
  const [showProfile, setShowProfile] = useState(false);

  /* Connect socket on mount (hook manages lifecycle) */
  useSocket();

  /** Mobile: go back to contact list */
  const handleBack = () => setActiveContact(null);

  /* ----- Mobile layout ----- */
  if (isMobile) {
    /* Mobile: profile is a full screen that replaces the view */
    if (showProfile) {
      return (
        <div className={styles.fullHeight}>
          <ProfilePopup
            onClose={() => setShowProfile(false)}
            onLogout={logout}
          />
        </div>
      );
    }
    if (activeContactId) {
      return (
        <div className={styles.fullHeight}>
          <ChatPanel onBack={handleBack} />
        </div>
      );
    }
    return (
      <div className={styles.fullHeight}>
        <ContactList onOpenProfile={() => setShowProfile(true)} />
      </div>
    );
  }

  /* ----- Desktop layout: profile overlays ON TOP, doesn't replace ----- */
  return (
    <div className={styles.desktop}>
      <div
        className={styles.sidebarPane}
        style={{ width: SIDEBAR_WIDTH_PX, minWidth: SIDEBAR_WIDTH_PX }}
      >
        <ContactList onOpenProfile={() => setShowProfile(true)} />
      </div>
      <div className={styles.chatPane}>
        {activeContactId ? <ChatPanel /> : <EmptyState />}
      </div>

      {/* Profile popup floats over the existing layout */}
      {showProfile && (
        <ProfilePopup
          onClose={() => setShowProfile(false)}
          onLogout={logout}
        />
      )}
    </div>
  );
};
