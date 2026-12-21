export const CONFIG = {
  API_URL: import.meta.env.VITE_API_URL || 'http://localhost:4000',
  WS_URL: import.meta.env.VITE_WS_URL || 'http://localhost:4003',
  TYPING_DEBOUNCE_MS: 1000,
  TYPING_TIMEOUT_MS: 3000,
} as const;

/** Palette used for avatar background colors, indexed by username hash. */
export const AVATAR_COLORS = [
  '#6366f1', // indigo
  '#8b5cf6', // violet
  '#ec4899', // pink
  '#ef4444', // red
  '#f97316', // orange
  '#eab308', // yellow
  '#22c55e', // green
  '#06b6d4', // cyan
] as const;

/** Width of the sidebar on desktop viewports. */
export const SIDEBAR_WIDTH_PX = 260;

/** Mobile breakpoint in pixels. */
export const MOBILE_BREAKPOINT_PX = 768;

/** Application display name. */
export const APP_NAME = 'Chat';
