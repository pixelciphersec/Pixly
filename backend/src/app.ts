import express from "express";
import cors from "cors";

import routes from "./routes/index.js";
import authRoutes from "./modules/auth/auth.routes.js";
import postRoutes from "./modules/posts/posts.routes.js";
import userRoutes from "./modules/users/users.routes.js";
import likeRoutes from "./modules/likes/likes.routes.js";
import commentRoutes from "./modules/comments/comments.routes.js";
import followRoutes from "./modules/follow/follow.routes.js";
import uploadRoutes from "./modules/upload/upload.routes.js";
import notificationRoutes from "./modules/notifications/notifications.routes.js";
import messageRoutes from "./modules/messages/messages.routes.js";

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api", routes);
app.use("/api/auth", authRoutes);
app.use("/api/posts", postRoutes);
app.use("/api/users", userRoutes);
app.use("/api/likes", likeRoutes);
app.use("/api/comments", commentRoutes);
app.use("/api/follow", followRoutes);
app.use("/api/upload", uploadRoutes);
app.use("/api/notifications", notificationRoutes);
app.use("/api/messages", messageRoutes);

export default app;