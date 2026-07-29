"use client";

import { useState } from "react";
import { toggleLike } from "@/services/post.service";
import CommentSection from "./CommentSection";

type Post = {
  id: string;
  caption: string;
  imageUrl: string;
  likesCount: number;
  commentsCount: number;
  likedByMe: boolean;
  author: {
    username: string;
    avatar: string | null;
  };
};

export default function PostCard({ post }: { post: Post }) {
  const [liked, setLiked] = useState(post.likedByMe);
  const [likesCount, setLikesCount] = useState(post.likesCount);

  const [liking, setLiking] = useState(false);

  const handleLike = async () => {
    if (liking) return;

    setLiking(true);

    try {
      const data = await toggleLike(post.id);

      setLiked(data.likedByMe);
      setLikesCount(data.likesCount);
    } catch (err) {
      console.error(err);
    } finally {
      setLiking(false);
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow border overflow-hidden mb-6">
      <div className="flex items-center justify-between p-4">
        <div className="flex items-center">
          <div className="w-10 h-10 rounded-full bg-blue-500"></div>

          <div className="ml-3">
            <h3 className="font-semibold">{post.author.username}</h3>

            <p className="text-sm text-gray-500">
              @{post.author.username.toLowerCase()}
            </p>
          </div>
        </div>

        <button>⋮</button>
      </div>

      <img
        src={post.imageUrl}
        alt={post.caption}
        className="w-full h-96 object-cover"
      />

      <CommentSection postId={post.id} />

      <div className="flex gap-6 text-2xl px-4 py-3">
        <button
          onClick={handleLike}
          disabled={liking}
          className="disabled:opacity-50"
>
          {liked ? "❤️" : "🤍"}
</button>

        <button>💬</button>

        <button>📤</button>
      </div>

      <p className="px-4 font-semibold">
        {likesCount.toLocaleString()} likes
      </p>

      <p className="px-4 py-3">
        <span className="font-semibold">
          {post.author.username}
        </span>{" "}
        {post.caption}
      </p>
    </div>
  );
}