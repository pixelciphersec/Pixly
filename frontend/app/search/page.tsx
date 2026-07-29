"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { searchUsers } from "@/services/search.service";

interface User {
  id: string;
  username: string;
  name: string;
  avatar: string | null;
}

export default function SearchPage() {
  const [query, setQuery] = useState("");
  const [users, setUsers] = useState<User[]>([]);

  useEffect(() => {
    const fetchUsers = async () => {
      if (!query.trim()) {
        setUsers([]);
        return;
      }

      try {
        const results = await searchUsers(query);
        setUsers(results);
      } catch (err) {
        console.error(err);
      }
    };

    fetchUsers();
  }, [query]);

  return (
    <div className="max-w-xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-6">
        Search Users
      </h1>

      <input
        type="text"
        placeholder="Search by username or name..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        className="w-full border rounded-lg p-3 mb-6"
      />

      <div className="space-y-3">
        {users.map((user) => (
          <Link
            key={user.id}
            href={`/profile/${user.username}`}
            className="flex items-center gap-4 p-3 border rounded-lg hover:bg-gray-100 transition"
          >
            <div className="w-12 h-12 rounded-full bg-gray-300 overflow-hidden">
              {user.avatar ? (
                <img
                  src={user.avatar}
                  alt={user.username}
                  className="w-full h-full object-cover"
                />
              ) : null}
            </div>

            <div>
              <p className="font-semibold">
                {user.name}
              </p>

              <p className="text-gray-500">
                @{user.username}
              </p>
            </div>
          </Link>
        ))}

        {query && users.length === 0 && (
          <p className="text-gray-500 text-center">
            No users found.
          </p>
        )}
      </div>
    </div>
  );
}