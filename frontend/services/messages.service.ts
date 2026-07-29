import api from "@/lib/axios";

export interface User {
  id: string;
  username: string;
  avatar: string | null;
}

export interface Message {
  id: string;
  text: string;
  senderId: string;
  createdAt: string;

  conversationId?: string;
  isRead?: boolean;
  sender?: User;
}

export interface Conversation {
  id: string;
  updatedAt: string;

  participants: {
    id: string;
    user: {
      id: string;
      username: string;
      avatar: string | null;
    };
  }[];

  messages: Message[];
}

export async function createConversation(userId: string) {
  const { data } = await api.post("/messages/conversation", {
    userId,
  });

  return data;
}

export async function getConversations(): Promise<Conversation[]> {
  const { data } = await api.get("/messages");

  return data.conversations;
}

export async function getMessages(
  conversationId: string
): Promise<Message[]> {
  const { data } = await api.get(
    `/messages/${conversationId}`
  );

  return data.messages;
}

export async function sendMessage(
  conversationId: string,
  text: string
): Promise<Message> {
  const { data } = await api.post(
    `/messages/${conversationId}`,
    {
      text,
    }
  );

  return data;
}

export async function markMessagesAsRead(
  conversationId: string
) {
  await api.patch(
    `/messages/${conversationId}/read`
  );
}

export async function getConversation(
  conversationId: string
): Promise<Conversation> {
  const { data } = await api.get(
    `/messages/conversation/${conversationId}`
  );

  return data.conversation;
}