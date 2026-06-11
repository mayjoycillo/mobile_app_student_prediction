import { io } from 'socket.io-client';

// Use same host as the window, but we rely on Vite's proxy in development
// and relative paths in production.
const socketUrl = window.location.protocol + '//' + window.location.host;

export const socket = io(socketUrl, {
  autoConnect: true,
  reconnection: true,
  path: process.env.NODE_ENV === 'production' ? '/socket.io' : '',
});
