import { Router } from "express";
import { authenticate } from "../../middleware/auth.middleware.js";
import {
  createConversationController,
  getConversationsController,
  getConversationController,
  sendMessageController,
  getMessagesController,
  markMessagesAsReadController,
} from "./messages.controller.js";

const router = Router();

router.post("/conversation", authenticate, createConversationController);

router.get("/", authenticate, getConversationsController);

router.get(
  "/conversation/:conversationId",
  authenticate,
  getConversationController
);

router.post("/:conversationId", authenticate, sendMessageController);

router.get("/:conversationId", authenticate, getMessagesController);

router.patch(
  "/:conversationId/read",
  authenticate,
  markMessagesAsReadController
);

export default router;