import { Server } from "socket.io";

let io: Server;

export function initSocket(server: any) {
  io = new Server(server, {
    cors: {
      origin: process.env.CLIENT_URL || "http://localhost:3000",
      credentials: true,
    },
  });

  io.on("connection", (socket) => {
  console.log("✅ User connected:", socket.id);

  socket.on("joinConversation", (conversationId: string) => {
    socket.join(conversationId);
    console.log(
      `📥 ${socket.id} joined conversation ${conversationId}`
    );
  });

  socket.on("leaveConversation", (conversationId: string) => {
    socket.leave(conversationId);
    console.log(
      `📤 ${socket.id} left conversation ${conversationId}`
    );
  });

  socket.on("disconnect", () => {
    console.log("❌ User disconnected:", socket.id);
  });
});

  return io;
}

export function getIO() {
  if (!io) {
    throw new Error("Socket.IO has not been initialized.");
  }

  return io;
}