import { Router } from "express";
import { getUserProfile, updateProfile, searchUsers } from "./users.controller.js";
import { authenticate } from "../../middleware/auth.middleware.js";

const router = Router();


router.get("/search", authenticate, searchUsers);
router.get("/:username", authenticate, getUserProfile);
router.patch("/me", authenticate, updateProfile);

export default router;