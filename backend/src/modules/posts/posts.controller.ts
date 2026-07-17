import { Response } from "express";
import prisma from "../../lib/prisma.js";
import { AuthRequest } from "../../middleware/auth.middleware.js";
import { createPostSchema } from "./posts.validation.js";

export async function createPost(req: AuthRequest, res: Response) {
  const result = createPostSchema.safeParse(req.body);

  if (!result.success) {
    return res.status(400).json({
      success: false,
      errors: result.error.flatten(),
    });
  }

  const { caption, imageUrl } = result.data;

  const post = await prisma.post.create({
    data: {
      caption,
      imageUrl,
      authorId: req.user!.id,
    },
  });

  return res.status(201).json({
    success: true,
    message: "Post created successfully",
    post,
  });
}

export async function getPosts(req: AuthRequest, res: Response) {
  const posts = await prisma.post.findMany({
    orderBy: {
      createdAt: "desc",
    },
    include: {
      author: {
        select: {
          id: true,
          username: true,
          avatar: true,
        },
      },
    },
  });

  return res.status(200).json({
    success: true,
    posts,
  });
}