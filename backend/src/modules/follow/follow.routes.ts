import { Router } from "express";
import { authenticate } from "../../middleware/auth.middleware.js";
import { follow, unfollow, } from "./follow.controller.js";

const router = Router();

router.post("/:userId", authenticate, follow);
router.delete("/:userId", authenticate, unfollow);

export default router;