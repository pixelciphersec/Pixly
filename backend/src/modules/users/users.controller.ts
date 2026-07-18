import { Request, Response } from "express";
import prisma from "../../lib/prisma.js";
import { AuthRequest } from "../../middleware/auth.middleware.js";
import { updateProfileSchema } from "./users.validation.js";

export async function getUserProfile(req: Request, res: Response) {
  const username = req.params.username as string;

  const user = await prisma.user.findUnique({
    where: {
      username,
    },
    select: {
      id: true,
      username: true,
      email: true,
      bio: true,
      avatar: true,
      createdAt: true,
      updatedAt: true,
      posts: {
        orderBy: {
          createdAt: "desc",
        },
        select: {
          id: true,
          caption: true,
          imageUrl: true,
          createdAt: true,
          updatedAt: true,
        },
      },
    },
  });

  if (!user) {
    return res.status(404).json({
      success: false,
      message: "User not found",
    });
  }

  return res.status(200).json({
    success: true,
    user,
  });
}

export async function updateProfile(req: AuthRequest, res: Response) {
  const result = updateProfileSchema.safeParse(req.body);

  if (!result.success) {
    return res.status(400).json({
      success: false,
      errors: result.error.flatten(),
    });
  }

  const user = await prisma.user.update({
    where: {
      id: req.user!.id,
    },
    data: result.data,
    select: {
      id: true,
      username: true,
      email: true,
      bio: true,
      avatar: true,
      updatedAt: true,
    },
  });

  return res.status(200).json({
    success: true,
    message: "Profile updated successfully",
    user,
  });
}