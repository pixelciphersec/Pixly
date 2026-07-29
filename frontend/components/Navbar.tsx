"use client";

import Link from "next/link";
import { Search, Heart, MessageCircle, Bell } from "lucide-react";
import { useNotification } from "@/context/NotificationContext";

export default function Navbar() {
  const { unreadCount } = useNotification();

  return (
    <nav className="sticky top-0 bg-white border-b z-50">
      <div className="max-w-5xl mx-auto flex justify-between items-center px-6 py-4">
        <Link href="/">
          <h1 className="text-2xl font-bold text-blue-600 cursor-pointer">
            Pixly
          </h1>
        </Link>

        <div className="flex items-center gap-6">
          <Link href="/search">
            <Search className="w-6 h-6 hover:text-blue-600 transition" />
          </Link>

          <Link href="/notifications" className="relative">
            <Bell className="w-6 h-6 hover:text-blue-600 transition" />

            {unreadCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full min-w-5 h-5 px-1 flex items-center justify-center">
                {unreadCount}
              </span>
            )}
          </Link>

          <Link href="/messages">
            <MessageCircle className="w-6 h-6 hover:text-blue-600 transition" />
          </Link>

          <Heart className="w-6 h-6 hover:text-blue-600 transition" />
        </div>
      </div>
    </nav>
  );
}