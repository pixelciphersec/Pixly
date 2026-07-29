import api from "@/lib/axios";

export interface Notification {
  id: string;
  type: "LIKE" | "COMMENT" | "FOLLOW";
  isRead: boolean;
  createdAt: string;

  sender: {
    id: string;
    username: string;
    avatar: string | null;
  };

  post?: {
    id: string;
    imageUrl: string;
  } | null;
}

export const getNotifications = async () => {
  const { data } = await api.get("/notifications");
  return data.notifications;
};

export const markAllAsRead = async () => {
  await api.patch("/notifications/read");
};

export const getUnreadCount = async () => {
  const notifications = await getNotifications();

  return notifications.filter(
    (notification: Notification) => !notification.isRead
  ).length;
};