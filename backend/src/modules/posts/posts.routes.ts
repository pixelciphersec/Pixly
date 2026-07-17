import { Router } from "express";
import {
  createPost,
  getPosts,
} from "./posts.controller.js";
import { authenticate } from "../../middleware/auth.middleware.js";

const router = Router();

router.get("/", authenticate, getPosts);
router.post("/", authenticate, createPost);

export default router;