import React, { useEffect, useRef } from 'react';
import { Avatar } from '@/components/avatar';
import { useAuthStore } from '@/stores/authStore';
import { useMediaQuery } from '@/hooks/useMediaQuery';
import styles from './profile-popup.module.css';

interface ProfilePopupProps {
  onClose: () => void;
  onLogout: () => void;
}

export const ProfilePopup: React.FC<ProfilePopupProps> = ({
  onClose,
  onLogout,
}) => {
  const user = useAuthStore((s) => s.user);
  const isMobile = useMediaQuery();
  const overlayRef = useRef<HTMLDivElement>(null);

  /* Close on click outside (desktop overlay mode) */
  const handleOverlayClick = (e: React.MouseEvent) => {
    if (e.target === overlayRef.current) {
      onClose();
    }
  };

  /* Close on Escape */
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [onClose]);

  if (!user) return null;

  const rows = [
    { label: 'Username', value: user.username },
    { label: 'About', value: 'Available' },
    { label: 'Email', value: user.email },
    { label: 'Devices', value: '1 device' },
    { label: 'Theme', value: 'System default' },
  ];

  const content = (
    <div className={isMobile ? styles.fullScreen : styles.card}>
      {/* Header with close/back */}
      <div className={styles.header}>
        {isMobile ? (
          <button
            type="button"
            className={styles.iconBtn}
            onClick={onClose}
            aria-label="Back"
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
              <path d="m15 18-6-6 6-6" />
            </svg>
          </button>
        ) : (
          <span className={styles.headerTitle}>Profile</span>
        )}
        {!isMobile && (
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
        )}
        {isMobile && <span className={styles.headerTitle}>Profile</span>}
      </div>

      {/* Avatar */}
      <div className={styles.avatarSection}>
        <Avatar username={user.username} size="lg" />
        <p className={styles.displayName}>{user.username}</p>
      </div>

      {/* Info rows — no underlines */}
      <div className={styles.rows}>
        {rows.map((row) => (
          <div key={row.label} className={styles.row}>
            <span className={styles.rowLabel}>{row.label}</span>
            <span className={styles.rowValue}>{row.value}</span>
          </div>
        ))}
      </div>

      {/* Sign out */}
      <div className={styles.signOutWrapper}>
        <button
          type="button"
          className={styles.signOutBtn}
          onClick={onLogout}
        >
          Sign out
        </button>
      </div>
    </div>
  );

  /* Mobile: full screen, no overlay */
  if (isMobile) return content;

  /* Desktop: overlay + centered card */
  return (
    <div
      ref={overlayRef}
      className={styles.overlay}
      onClick={handleOverlayClick}
    >
      {content}
    </div>
  );
};
