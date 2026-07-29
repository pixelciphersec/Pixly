import { Request, Response } from "express";
import prisma from "../../lib/prisma.js";
import { AuthRequest } from "../../middleware/auth.middleware.js";
import { updateProfileSchema } from "./users.validation.js";

export async function getUserProfile(req: AuthRequest, res: Response) {
  console.log("Profile request:", req.params.username);
  
  const username = req.params.username as string;

  const user = await prisma.user.findUnique({
    where: {
      username,
    },
    select: {
  id: true,
  name: true,
  username: true,
  email: true,
  bio: true,
  avatar: true,
  createdAt: true,
  updatedAt: true,

  _count: {
    select: {
      posts: true,
      followers: true,
      following: true,
    },
  },
      followers: {
    where: {
      followerId: req.user!.id,
    },
    select: {
      id: true,
    },
  },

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

      _count: {
        select: {
          likes: true,
          comments: true,
        },
      },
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
  user: {
    ...user,
    isFollowing: user.followers.length > 0,
  },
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
      name: true,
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

export async function searchUsers(req: AuthRequest, res: Response) {
  const query = (req.query.q as string)?.trim();

  if (!query) {
    return res.status(200).json({
      success: true,
      users: [],
    });
  }

  const users = await prisma.user.findMany({
    where: {
      OR: [
        {
          username: {
            contains: query,
            mode: "insensitive",
          },
        },
        {
          name: {
            contains: query,
            mode: "insensitive",
          },
        },
      ],
    },
    select: {
      id: true,
      username: true,
      name: true,
      avatar: true,
    },
    take: 20,
  });

  return res.json({
    success: true,
    users,
  });
}