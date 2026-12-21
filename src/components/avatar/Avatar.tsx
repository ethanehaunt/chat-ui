import React from 'react';
import { getInitials, getAvatarColor } from '@/utils/initials';
import type { AvatarSize } from '@/types';
import styles from './avatar.module.css';

interface AvatarProps {
  username: string;
  size?: AvatarSize;
}

const SIZE_MAP: Record<AvatarSize, number> = {
  sm: 28,
  md: 36,
  lg: 52,
};

const FONT_SIZE_MAP: Record<AvatarSize, number> = {
  sm: 11,
  md: 13,
  lg: 18,
};

export const Avatar: React.FC<AvatarProps> = ({ username, size = 'md' }) => {
  const initials = getInitials(username);
  const bgColor = getAvatarColor(username);
  const px = SIZE_MAP[size];
  const fontSize = FONT_SIZE_MAP[size];

  return (
    <div
      className={styles.avatar}
      style={{
        width: px,
        height: px,
        backgroundColor: bgColor,
        fontSize,
      }}
      aria-label={username}
    >
      {initials}
    </div>
  );
};
