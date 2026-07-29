import prisma from "../../lib/prisma.js";

export async function createOrGetConversation(
  currentUserId: string,
  otherUserId: string
) {
  if (currentUserId === otherUserId) {
    throw new Error("You cannot message yourself.");
  }

  // Check if the other user exists
  const otherUser = await prisma.user.findUnique({
    where: { id: otherUserId },
  });

  if (!otherUser) {
    throw new Error("User not found.");
  }

  // Find an existing conversation between the two users
  const conversations = await prisma.conversation.findMany({
    include: {
      participants: true,
    },
  });

  const existingConversation = conversations.find((conversation) => {
    const participantIds = conversation.participants.map((p) => p.userId);

    return (
      participantIds.length === 2 &&
      participantIds.includes(currentUserId) &&
      participantIds.includes(otherUserId)
    );
  });

  if (existingConversation) {
    return existingConversation;
  }

  // Create a new conversation
  return prisma.conversation.create({
    data: {
      participants: {
        create: [
          { userId: currentUserId },
          { userId: otherUserId },
        ],
      },
    },
    include: {
      participants: true,
    },
  });
}

export async function getConversations(userId: string) {
  return prisma.conversation.findMany({
    where: {
      participants: {
        some: {
          userId,
        },
      },
    },
    include: {
      participants: {
        include: {
          user: {
            select: {
              id: true,
              username: true,
              avatar: true,
            },
          },
        },
      },
      messages: {
        orderBy: {
          createdAt: "desc",
        },
        take: 1,
        select: {
          id: true,
          text: true,
          createdAt: true,
          senderId: true,
        },
      },
    },
    orderBy: {
      updatedAt: "desc",
    },
  });
}

export async function sendMessage(
  conversationId: string,
  senderId: string,
  text: string
) {
  // Check if the user belongs to the conversation
  const participant = await prisma.conversationParticipant.findFirst({
    where: {
      conversationId,
      userId: senderId,
    },
  });

  if (!participant) {
    throw new Error("Conversation not found.");
  }

  const message = await prisma.message.create({
    data: {
      conversationId,
      senderId,
      text,
    },
    include: {
      sender: {
        select: {
          id: true,
          username: true,
          avatar: true,
        },
      },
    },
  });

  // Update conversation timestamp
  await prisma.conversation.update({
    where: {
      id: conversationId,
    },
    data: {},
  });

  return message;
}
export async function getMessages(
  conversationId: string,
  userId: string
) {
  // Verify the user belongs to the conversation
  const participant = await prisma.conversationParticipant.findFirst({
    where: {
      conversationId,
      userId,
    },
  });

  if (!participant) {
    throw new Error("Conversation not found.");
  }

  return prisma.message.findMany({
    where: {
      conversationId,
    },
    include: {
      sender: {
        select: {
          id: true,
          username: true,
          avatar: true,
        },
      },
    },
    orderBy: {
      createdAt: "asc",
    },
  });
}

export async function markMessagesAsRead(
  conversationId: string,
  userId: string
) {
  // Verify the user is part of the conversation
  const participant = await prisma.conversationParticipant.findFirst({
    where: {
      conversationId,
      userId,
    },
  });

  if (!participant) {
    throw new Error("Conversation not found.");
  }

  return prisma.message.updateMany({
    where: {
      conversationId,
      senderId: {
        not: userId,
      },
      isRead: false,
    },
    data: {
      isRead: true,
    },
  });
}

export async function getConversation(
  conversationId: string,
  userId: string
) {
  // Verify the user belongs to the conversation
  const participant = await prisma.conversationParticipant.findFirst({
    where: {
      conversationId,
      userId,
    },
  });

  if (!participant) {
    throw new Error("Conversation not found.");
  }

  return prisma.conversation.findUnique({
    where: {
      id: conversationId,
    },
    include: {
      participants: {
        include: {
          user: {
            select: {
              id: true,
              username: true,
              avatar: true,
            },
          },
        },
      },
    },
  });
}