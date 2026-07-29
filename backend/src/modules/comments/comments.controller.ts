import { Response } from "express";
import prisma from "../../lib/prisma.js";
import { AuthRequest } from "../../middleware/auth.middleware.js";
import { createComment, getComments, deleteComment } from "./comments.service.js";
import { createCommentSchema } from "./comments.validation.js";

export async function createCommentController(
  req: AuthRequest,
  res: Response
) {
  const postId = req.params.postId as string;

  const validation = createCommentSchema.safeParse(req.body);

  if (!validation.success) {
    return res.status(400).json({
      success: false,
      errors: validation.error.flatten().fieldErrors,
    });
  }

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

  const comment = await createComment({
    text: validation.data.text,
    userId: req.user!.id,
    postId,
  });

  return res.status(201).json({
    success: true,
    comment,
  });
}

export async function getCommentsController(
  req: AuthRequest,
  res: Response
) {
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

  const comments = await getComments(postId);

  return res.status(200).json({
    success: true,
    comments,
  });
}

export async function deleteCommentController(
  req: AuthRequest,
  res: Response
) {
  try {
    const commentId = req.params.commentId as string;

    await deleteComment(commentId, req.user!.id);

    return res.status(200).json({
      success: true,
      message: "Comment deleted successfully",
    });
  } catch (error) {
    if (error instanceof Error) {
      if (error.message === "Comment not found") {
        return res.status(404).json({
          success: false,
          message: error.message,
        });
      }

      if (error.message === "Unauthorized") {
        return res.status(403).json({
          success: false,
          message: "You can only delete your own comments",
        });
      }
    }

    console.error(error);

    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
}