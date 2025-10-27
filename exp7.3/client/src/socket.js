// /client/src/socket.js
import io from 'socket.io-client';

// We connect manually with io() because the proxy in package.json
// will automatically forward this to http://localhost:4000
export const socket = io();