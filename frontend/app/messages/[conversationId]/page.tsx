"use client";

import { ArrowLeft } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { useParams } from "next/navigation";
import {
  getMessages,
  sendMessage,
  markMessagesAsRead,
  getConversation,
  Message,
  Conversation,
} from "@/services/messages.service";
import { socket } from "@/lib/socket";

export default function ChatPage() {
  const params = useParams();
  const conversationId = params.conversationId as string;

  const [messages, setMessages] = useState<Message[]>([]);
  const [text, setText] = useState("");
  
  useEffect(() => {
  socket.connect();

  return () => {
    socket.disconnect();
  };
}, []);

  const [loading, setLoading] = useState(true);

  const inputRef = useRef<HTMLInputElement>(null);

  const [conversation, setConversation] = useState<Conversation | null>(null);
  
  const router = useRouter();

  const [currentUser ] = useState<{ id: string } | null>(() => {
    if (typeof window === "undefined") return null;

    const user = localStorage.getItem("user");
    return user ? JSON.parse(user) : null;
  });

  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
  if (!conversationId) return;

  socket.emit("joinConversation", conversationId);

  return () => {
    socket.emit("leaveConversation", conversationId);
  };
}, [conversationId]);

    useEffect(() => {
  async function handleNewMessage(message: Message) {
    setMessages((prev) => {
      if (prev.some((m) => m.id === message.id)) {
        return prev;
      }

      return [...prev, message];
    });

    // If this message was sent by the OTHER user,
    // immediately mark it as read.
    if (message.senderId !== currentUser?.id) {
      await markMessagesAsRead(conversationId);
    }
  }

  socket.on("newMessage", handleNewMessage);

  return () => {
    socket.off("newMessage", handleNewMessage);
  };
}, [conversationId, currentUser]);

useEffect(() => {
  function handleMessagesRead(data: {
    conversationId: string;
    readerId: string;
  }) {

    if (data.conversationId !== conversationId) return;

    setMessages((prev) => {

      const updated = prev.map((message) =>
        message.senderId === currentUser?.id
          ? {
              ...message,
              isRead: true,
            }
          : message
      );

      return updated;
    });
  }

  socket.on("messagesRead", handleMessagesRead);

  return () => {
    socket.off("messagesRead", handleMessagesRead);
  };
}, [conversationId, currentUser]);

  //load chat
  useEffect(() => {
    async function loadChat() {
      try {
        const data = await getMessages(conversationId);

        setMessages(data);

        const conversation = await getConversation(conversationId);
          setConversation(conversation);

        await markMessagesAsRead(conversationId);
      } catch (err) {
      } finally {
        setLoading(false);
      }
    }

    if (conversationId) {
      loadChat();
    }
  }, [conversationId]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [messages]);

  async function handleSend() {
  if (!text.trim()) return;

  try {
    await sendMessage(conversationId, text);

    setText("");
  } catch (err) {
  }
}

  if (loading) {
    return (
      <div className="max-w-2xl mx-auto p-6">
        Loading chat...
      </div>
    );
  }

const otherUser = conversation?.participants.find(
  (participant) => participant.user.id !== currentUser?.id
)?.user;

const lastMyMessageId = [...messages]
  .reverse()
  .find((message) => message.senderId === currentUser?.id)?.id;

  return (
    <div className="max-w-2xl mx-auto h-screen flex flex-col">

      <div className="border-b bg-white p-4 flex items-center gap-3">
  <button
    onClick={() => router.push("/messages")}
    className="p-2 rounded-full hover:bg-gray-100"
  >
    <ArrowLeft size={20} />
  </button>

  <img
    src={otherUser?.avatar ?? "https://placehold.co/50x50"}
    alt={otherUser?.username ?? "User"}
    className="w-11 h-11 rounded-full object-cover"
  />

  <div>
    <h2 className="font-semibold text-lg">
      {otherUser?.username}
    </h2>

    <p className="text-sm text-gray-500">
      Conversation
    </p>
  </div>
</div>

      <div className="flex-1 overflow-y-auto p-4 space-y-3">

        {messages.map((message) => {
  const isMe = message.senderId === currentUser?.id;

  return (
    <div
      key={message.id}
      className={`flex ${isMe ? "justify-end" : "justify-start"}`}
    >
      <div
        className={`max-w-[70%] px-4 py-2 rounded-3xl shadow-sm ${
          isMe
            ? "bg-blue-600 text-white rounded-br-md"
            : "bg-gray-100 text-gray-900 rounded-bl-md"
        }`}
      >
        <p className="break-words">{message.text}</p>

        <p
          className={`mt-1 text-[10px] ${
            isMe
              ? "text-blue-100"
              : "text-gray-500"
          }`}
        >
          {new Date(message.createdAt).toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
            
          })}
        </p>
        {isMe && message.id === lastMyMessageId && (
  <p className="text-[10px] text-blue-100 mt-1">
    {message.isRead ? "Seen" : "Sent"}
  </p>
)}
      </div>
    </div>
  );
})}

        <div ref={bottomRef} />

      </div>

      <div className="border-t p-4 flex gap-2">
        <input
          ref={inputRef}
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey) {
              e.preventDefault();
              handleSend();
    }
  }}
      placeholder="Message..."
      className="flex-1 border rounded-full px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
/>
   <button
    onClick={handleSend}
    className="bg-blue-600 text-white px-5 rounded-full hover:bg-blue-700"
  >
    Send
  </button>
</div>
</div>
);
}