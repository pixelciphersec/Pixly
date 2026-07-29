import { Router } from "express";
import {
  createPost,
  getPostsController,
  toggleLike, 
} from "./posts.controller.js";
import { authenticate } from "../../middleware/auth.middleware.js";

const router = Router();

router.get("/", authenticate, getPostsController);
router.post("/", authenticate, createPost);

// ❤️ Like / Unlike
router.post("/:id/like", authenticate, toggleLike);

export default router;