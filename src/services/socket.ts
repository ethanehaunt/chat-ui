import { io, Socket } from 'socket.io-client';
import { CONFIG } from '@/constants/config';

let socket: Socket | null = null;

/**
 * Connect to the WebSocket server with JWT authentication.
 * Returns the singleton socket instance.
 */
export function connect(token: string): Socket {
  if (socket?.connected) {
    return socket;
  }

  socket = io(CONFIG.WS_URL, {
    auth: { token },
    transports: ['websocket', 'polling'],
    reconnection: true,
    reconnectionDelay: 1000,
    reconnectionAttempts: 10,
  });

  return socket;
}

/** Disconnect and clean up the socket. */
export function disconnect(): void {
  if (socket) {
    socket.removeAllListeners();
    socket.disconnect();
    socket = null;
  }
}

/** Get the current socket instance (may be null). */
export function getSocket(): Socket | null {
  return socket;
}
