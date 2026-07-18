import { Router } from "express";
import {
  getUserProfile,
  updateProfile,
} from "./users.controller.js";
import { authenticate } from "../../middleware/auth.middleware.js";

const router = Router();

router.get("/:username", getUserProfile);
router.patch("/me", authenticate, updateProfile);

export default router;