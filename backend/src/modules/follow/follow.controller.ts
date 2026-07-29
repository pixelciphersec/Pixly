import { Response } from "express";
import { AuthRequest } from "../../middleware/auth.middleware.js";
import { followUser, unfollowUser } from "./follow.service.js";

export const follow = async (
  req: AuthRequest,
  res: Response
) => {
  try {
    const followerId = req.user!.id;

    const followingId = Array.isArray(req.params.userId)
      ? req.params.userId[0]
      : req.params.userId;

    const result = await followUser(followerId, followingId);

    res.status(200).json(result);
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Something went wrong.";

    res.status(400).json({
      success: false,
      message,
    });
  }
};

export const unfollow = async (
  req: AuthRequest,
  res: Response
) => {
  try {
    const followerId = req.user!.id;

    const followingId = Array.isArray(req.params.userId)
      ? req.params.userId[0]
      : req.params.userId;

    const result = await unfollowUser(followerId, followingId);

    res.status(200).json(result);
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Something went wrong.";

    res.status(400).json({
      success: false,
      message,
    });
  }
};