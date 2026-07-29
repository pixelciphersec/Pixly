"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Conversation, getConversations } from "@/services/messages.service";

export default function MessagesPage() {
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadConversations() {
      try {
        const data = await getConversations();
        setConversations(data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    }

    loadConversations();
  }, []);

  if (loading) {
    return (
      <div className="max-w-2xl mx-auto p-6">
        Loading conversations...
      </div>
    );
  }

  if (conversations.length === 0) {
    return (
      <div className="max-w-2xl mx-auto p-6">
        <h1 className="text-2xl font-bold mb-4">Messages</h1>
        <p className="text-gray-500">
          No conversations yet.
        </p>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-6">
        Messages
      </h1>

      <div className="space-y-4">
        {conversations.map((conversation) => {
            const currentUser = JSON.parse(
                localStorage.getItem("user") || "{}"
            );
            const otherUser = conversation.participants.find(
                (participant) => participant.user.id !== currentUser.id
            )?.user;

          const lastMessage = conversation.messages[0];

          return (
            <Link
              key={conversation.id}
              href={`/messages/${conversation.id}`}
              className="flex items-center gap-4 border rounded-lg p-4 hover:bg-gray-50 transition"
            >
              <img
                src={
                  otherUser?.avatar ||
                  "https://placehold.co/60x60"
                }
                alt={otherUser?.username}
                className="w-14 h-14 rounded-full object-cover"
              />

              <div className="flex-1">
                <h2 className="font-semibold">
                  {otherUser?.username}
                </h2>

                <p className="text-gray-500 text-sm truncate">
                  {lastMessage?.text ??
                    "Start chatting"}
                </p>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}