import prisma from "../../lib/prisma.js";
import { createNotification } from "../notifications/notifications.service.js";

interface CreateCommentData {
  text: string;
  userId: string;
  postId: string;
}

export async function createComment(data: CreateCommentData) {
  const post = await prisma.post.findUnique({
    where: {
      id: data.postId,
    },
    select: {
      authorId: true,
    },
  });

  if (!post) {
    throw new Error("Post not found");
  }

  const comment = await prisma.comment.create({
    data,
    include: {
      user: {
        select: {
          id: true,
          username: true,
          avatar: true,
        },
      },
    },
  });

  await createNotification({
    senderId: data.userId,
    receiverId: post.authorId,
    type: "COMMENT",
    postId: data.postId,
  });

  return comment;
}

export async function getComments(postId: string) {
  return prisma.comment.findMany({
    where: {
      postId,
    },
    orderBy: {
      createdAt: "asc",
    },
    include: {
      user: {
        select: {
          id: true,
          username: true,
          avatar: true,
        },
      },
    },
  });
}

export async function deleteComment(
  commentId: string,
  userId: string
) {
  const comment = await prisma.comment.findUnique({
    where: {
      id: commentId,
    },
  });

  if (!comment) {
    throw new Error("Comment not found");
  }

  if (comment.userId !== userId) {
    throw new Error("Unauthorized");
  }

  return prisma.comment.delete({
    where: {
      id: commentId,
    },
  });
}