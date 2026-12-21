export const SOCKET_EVENTS = {
  MESSAGE_SEND: 'message:send',
  MESSAGE_INCOMING: 'message:incoming',
  MESSAGE_DELIVERED: 'message:delivered',
  MESSAGE_READ: 'message:read',
  MESSAGE_QUEUED: 'message:queued',
  TYPING_START: 'typing:start',
  TYPING_STOP: 'typing:stop',
  ERROR: 'error',
} as const;
