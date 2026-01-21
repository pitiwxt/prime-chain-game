import { io } from 'socket.io-client';

// For local dev, assuming backend on 3000
const URL = 'http://localhost:3000';

export const socket = io(URL, {
    autoConnect: false
});
