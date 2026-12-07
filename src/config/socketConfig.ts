import { io, Socket } from 'socket.io-client';

export let socket: Socket;
const RETRY_INTERVAL = 10000;
export let timeout: NodeJS.Timeout;
const SOCKET_URL = process.env.REACT_APP_WS_URL;

export const initializeSocket = (userId: string) => {
  if (!socket?.connected) {
    socket = io(SOCKET_URL, {
      transports: ['websocket'],
      reconnection: true,
      reconnectionAttempts: Infinity,
      reconnectionDelay: 5000,
      query: { userId },
    });
  }
};

export const retryConnectOnFailure = () => {
  timeout = setTimeout(() => {
    if (!socket.connected) {
      socket.connect();
      retryConnectOnFailure();
    }
  }, RETRY_INTERVAL);
};

export const onConnect = () => {
  // eslint-disable-next-line no-console
  console.log('Socket connected');
  clearTimeout(timeout);
};

export const onDisconnect = () => {
  // eslint-disable-next-line no-console
  console.log('Socket disconnected');
  retryConnectOnFailure();
};
