import { Response } from "express";
import { AuthRequest } from "../../middleware/auth.middleware.js";
import {
  getNotifications,
  markAllAsRead,
} from "./notifications.service.js";

export async function getNotificationsController(
  req: AuthRequest,
  res: Response
) {
  console.log(req.user);

  const notifications = await getNotifications(req.user!.id);

  console.log(notifications);

  res.json({
    notifications,
  });
}

export async function markAllAsReadController(
  req: AuthRequest,
  res: Response
) {
  try {
    await markAllAsRead(req.user!.id);

    res.json({
      message: "Notifications marked as read",
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Failed to update notifications",
    });
  }
}