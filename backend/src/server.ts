import dotenv from "dotenv";
dotenv.config();

import http from "http";

import app from "./app.js";
import followRoutes from "./modules/follow/follow.routes.js";
import { initSocket } from "./socket.js";

app.use("/api/follows", followRoutes);

const PORT = Number(process.env.PORT) || 5000;

const server = http.createServer(app);

// Initialize Socket.IO
initSocket(server);

server.listen(PORT, () => {
  console.log(`🚀 Pixly API running on http://localhost:${PORT}`);
});