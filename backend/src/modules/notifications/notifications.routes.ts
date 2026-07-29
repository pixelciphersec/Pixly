import { Router } from "express";
import { authenticate } from "../../middleware/auth.middleware.js";

import {
  getNotificationsController,
  markAllAsReadController,
} from "./notifications.controller.js";

const router = Router();

router.get("/", authenticate, getNotificationsController);

router.patch("/read", authenticate, markAllAsReadController);

export default router;