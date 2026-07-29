import prisma from "../../lib/prisma.js";

export async function createNotification({
  senderId,
  receiverId,
  type,
  postId,
}: {
  senderId: string;
  receiverId: string;
  type: "LIKE" | "COMMENT" | "FOLLOW";
  postId?: string;
}) {
  // Don't notify yourself
  if (senderId === receiverId) return null;

  return prisma.notification.create({
    data: {
      senderId,
      receiverId,
      type,
      postId,
    },
  });
}

export async function getNotifications(userId: string) {
  return prisma.notification.findMany({
    where: {
      receiverId: userId,
    },
    include: {
      sender: {
        select: {
          id: true,
          username: true,
          avatar: true,
        },
      },
      post: {
        select: {
          id: true,
          imageUrl: true,
        },
      },
    },
    orderBy: {
      createdAt: "desc",
    },
  });
}

export async function markAllAsRead(userId: string) {
  return prisma.notification.updateMany({
    where: {
      receiverId: userId,
      isRead: false,
    },
    data: {
      isRead: true,
    },
  });
}