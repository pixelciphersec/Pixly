"use client";

import { useEffect, useState } from "react";
import { getNotifications, markAllAsRead, Notification, } from "@/services/notification.service";
import { useNotification } from "@/context/NotificationContext";

export default function NotificationsPage() {
  const { clearUnreadCount } = useNotification();
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadNotifications() {
      try {
        const data = await getNotifications();
        setNotifications(data);

        await markAllAsRead();
        clearUnreadCount();

      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    }

    loadNotifications();
  }, []);

  if (loading) {
    return (
      <div className="p-6">
        Loading...
      </div>
    );
  }

  return (
  <div className="max-w-2xl mx-auto p-6">
    <h1 className="text-3xl font-bold mb-8">
      🔔 Notifications
    </h1>

    {notifications.length === 0 ? (
      <div className="text-center text-gray-500 py-10">
        No notifications yet.
      </div>
    ) : (
      <div className="space-y-4">
        {notifications.map((notification) => (
          <div
            key={notification.id}
            className={`flex items-center justify-between p-4 rounded-xl border ${
              notification.isRead
                ? "bg-white"
                : "bg-blue-50 border-blue-300"
            }`}
          >
            <div className="flex items-center gap-4">
              <img
                src={
                  notification.sender.avatar ||
                  "https://ui-avatars.com/api/?name=" +
                    notification.sender.username
                }
                alt=""
                className="w-12 h-12 rounded-full object-cover"
              />

              <div>
                <p>
                  <span className="font-semibold">
                    {notification.sender.username}
                  </span>{" "}
                  {notification.type === "LIKE" &&
                    "liked your post ❤️"}

                  {notification.type === "COMMENT" &&
                    "commented on your post 💬"}

                  {notification.type === "FOLLOW" &&
                    "started following you 👤"}
                </p>

                <p className="text-sm text-gray-500">
                  {new Date(notification.createdAt).toLocaleString()}
                </p>
              </div>
            </div>

            {notification.post && (
              <img
                src={notification.post.imageUrl}
                alt=""
                className="w-14 h-14 rounded-lg object-cover"
              />
            )}
          </div>
        ))}
      </div>
    )}
  </div>
);
}