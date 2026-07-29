import prisma from "../../lib/prisma.js";
import { createNotification } from "../notifications/notifications.service.js";

export const followUser = async (
  followerId: string,
  followingId: string
) => {
  if (followerId === followingId) {
    throw new Error("You cannot follow yourself.");
  }

  const user = await prisma.user.findUnique({
    where: { id: followingId },
  });

  if (!user) {
    throw new Error("User not found.");
  }

  const existing = await prisma.follow.findUnique({
    where: {
      followerId_followingId: {
        followerId,
        followingId,
      },
    },
  });

  if (existing) {
    throw new Error("Already following.");
  }

  await prisma.follow.create({
    data: {
      followerId,
      followingId,
    },
  });

  await createNotification({
    senderId: followerId,
    receiverId: followingId,
    type: "FOLLOW",
  });

  return {
    success: true,
    message: "User followed successfully.",
  };
};

export const unfollowUser = async (
  followerId: string,
  followingId: string
) => {
  await prisma.follow.delete({
    where: {
      followerId_followingId: {
        followerId,
        followingId,
      },
    },
  });

  return {
    success: true,
    message: "User unfollowed successfully.",
  };
};