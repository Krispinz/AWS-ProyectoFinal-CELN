//socket.io aquí, trabajando como middleware para la comunicación en tiempo real
import { io } from 'socket.io-client';

const socket = io('http://localhost:4000', { withCredentials: true });

export default socket;