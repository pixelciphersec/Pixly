import { Response } from "express";
import { getIO } from "../../socket.js";
import { AuthRequest } from "../../middleware/auth.middleware.js";
import { createOrGetConversation,
  sendMessage,
  getMessages,
  getConversations,
  markMessagesAsRead,
  getConversation } from "./messages.service.js";

export async function createConversationController(
  req: AuthRequest,
  res: Response
) {
  try {
    const conversation = await createOrGetConversation(
      req.user!.id,
      req.body.userId
    );

    res.status(200).json(conversation);
  } catch (error) {
    res.status(400).json({
      message: error instanceof Error ? error.message : "Something went wrong",
    });
  }
}

export async function getConversationsController(
  req: AuthRequest,
  res: Response
) {
  try {
    const conversations = await getConversations(req.user!.id);

    res.json({
      conversations,
    });
  } catch (error) {
    res.status(500).json({
      message: error instanceof Error ? error.message : "Something went wrong",
    });
  }
}

export async function sendMessageController(
  req: AuthRequest<{ conversationId: string }>,
  res: Response
) {
  try {
    const conversationId = Array.isArray(req.params.conversationId)
    ? req.params.conversationId[0]
    : req.params.conversationId;

    const message = await sendMessage(
    conversationId,
    req.user!.id,
    req.body.text
);

getIO().to(conversationId).emit("newMessage", message);

    res.status(201).json(message);
  } catch (error) {
    res.status(400).json({
      message:
        error instanceof Error
          ? error.message
          : "Something went wrong",
    });
  }
}

export async function getMessagesController(
  req: AuthRequest<{ conversationId: string }>,
  res: Response
) {
  try {
    const messages = await getMessages(
      req.params.conversationId,
      req.user!.id
    );

    res.json({ messages });
  } catch (error) {
    res.status(400).json({
      message:
        error instanceof Error
          ? error.message
          : "Something went wrong",
    });
  }
}

export async function markMessagesAsReadController(
  req: AuthRequest<{ conversationId: string }>,
  res: Response
) {
  try {
    const conversationId = req.params.conversationId;

    console.log("📖 Marking messages as read");

    await markMessagesAsRead(
      conversationId,
      req.user!.id
    );

    console.log("📡 Emitting messagesRead");

    getIO().to(conversationId).emit("messagesRead", {
      conversationId,
      readerId: req.user!.id,
    });

    res.json({
      success: true,
    });
  } catch (error) {
    res.status(400).json({
      message:
        error instanceof Error
          ? error.message
          : "Something went wrong",
    });
  }
}

export async function getConversationController(
  req: AuthRequest<{ conversationId: string }>,
  res: Response
) {
  try {
    const conversation = await getConversation(
      req.params.conversationId,
      req.user!.id
    );

    res.json({
      conversation,
    });
  } catch (error) {
    res.status(404).json({
      message:
        error instanceof Error
          ? error.message
          : "Conversation not found",
    });
  }
}