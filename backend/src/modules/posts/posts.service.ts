import prisma from "../../lib/prisma.js";
import { createNotification } from "../notifications/notifications.service.js";

interface CreatePostData {
  caption?: string;
  imageUrl: string;
  authorId: string;
}

export async function createPost(data: CreatePostData) {
  return prisma.post.create({
    data,
  });
}

export async function getPosts(userId: string) {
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
      _count: {
        select: {
          likes: true,
          comments: true,
        },
      },
      likes: {
        where: {
          userId,
        },
        select: {
          id: true,
        },
      },
    },
  });

  return posts.map((post) => ({
    id: post.id,
    caption: post.caption,
    imageUrl: post.imageUrl,
    createdAt: post.createdAt,
    updatedAt: post.updatedAt,

    author: post.author,

    likesCount: post._count.likes,
    commentsCount: post._count.comments,
    likedByMe: post.likes.length > 0,
  }));
}

export async function toggleLike(
  postId: string,
  userId: string
) {
  const post = await prisma.post.findUnique({
    where: {
      id: postId,
    },
    select: {
      authorId: true,
    },
  });

  if (!post) {
    throw new Error("Post not found");
  }

  const existingLike = await prisma.like.findUnique({
    where: {
      userId_postId: {
        userId,
        postId,
      },
    },
  });

  if (existingLike) {
    await prisma.like.delete({
      where: {
        id: existingLike.id,
      },
    });
  } else {
    await prisma.like.create({
      data: {
        userId,
        postId,
      },
    });

    await createNotification({
      senderId: userId,
      receiverId: post.authorId,
      type: "LIKE",
      postId,
    });
  }

  const likesCount = await prisma.like.count({
    where: {
      postId,
    },
  });

  return {
    likedByMe: !existingLike,
    likesCount,
  };
}