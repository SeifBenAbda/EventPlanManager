import { Server } from "socket.io";
import { Server as HttpServer } from "http";

let io: Server | null = null;

export const initializeSocket = (httpServer: HttpServer): void => {
    io = new Server(httpServer, {
        cors: {
            origin: "*", // Adjust as needed
        },
    });
};

export const getSocketIO = (): Server => {
    if (!io) {
        throw new Error("Socket.io not initialized. Call initializeSocket first.");
    }
    return io;
};
