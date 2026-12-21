import { AVATAR_COLORS } from '@/constants/config';

/**
 * Extract up to two uppercase initials from a username.
 * Handles underscore-separated names (e.g. "arjun_k" -> "AK").
 */
export function getInitials(username: string): string {
  const parts = username.split(/[_\s-]+/).filter(Boolean);
  if (parts.length >= 2) {
    return (parts[0][0] + parts[1][0]).toUpperCase();
  }
  return username.slice(0, 2).toUpperCase();
}

/**
 * Deterministic color from the avatar palette based on a simple string hash.
 */
export function getAvatarColor(username: string): string {
  let hash = 0;
  for (let i = 0; i < username.length; i++) {
    hash = username.charCodeAt(i) + ((hash << 5) - hash);
  }
  const index = Math.abs(hash) % AVATAR_COLORS.length;
  return AVATAR_COLORS[index];
}
