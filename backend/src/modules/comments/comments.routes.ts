import { Router } from "express";
import { authenticate } from "../../middleware/auth.middleware.js";

import {
  createCommentController,
  getCommentsController,
  deleteCommentController,
} from "./comments.controller.js";

const router = Router();

router.get("/:postId", authenticate, getCommentsController);

router.post("/:postId", authenticate, createCommentController);

router.delete("/:commentId", authenticate, deleteCommentController);

export default router;