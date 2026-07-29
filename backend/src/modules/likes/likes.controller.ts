import { Response } from "express";
import prisma from "../../lib/prisma.js";
import { AuthRequest } from "../../middleware/auth.middleware.js";

export async function likePost(req: AuthRequest, res: Response) {
  const postId = req.params.postId as string;

  const post = await prisma.post.findUnique({
    where: {
      id: postId,
    },
  });

  if (!post) {
    return res.status(404).json({
      success: false,
      message: "Post not found",
    });
  }

  const existingLike = await prisma.like.findUnique({
    where: {
      userId_postId: {
        userId: req.user!.id,
        postId,
      },
    },
  });

  if (existingLike) {
    return res.status(400).json({
      success: false,
      message: "You already liked this post",
    });
  }

  const like = await prisma.like.create({
    data: {
      userId: req.user!.id,
      postId,
    },
  });

  return res.status(201).json({
    success: true,
    message: "Post liked successfully",
    like,
  });
}

export async function unlikePost(req: AuthRequest, res: Response) {
  const postId = req.params.postId as string;

  const like = await prisma.like.findUnique({
    where: {
      userId_postId: {
        userId: req.user!.id,
        postId,
      },
    },
  });

  if (!like) {
    return res.status(404).json({
      success: false,
      message: "Like not found",
    });
  }

  await prisma.like.delete({
    where: {
      userId_postId: {
        userId: req.user!.id,
        postId,
      },
    },
  });

  return res.status(200).json({
    success: true,
    message: "Post unliked successfully",
  });
}