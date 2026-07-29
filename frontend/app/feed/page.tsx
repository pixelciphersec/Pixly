"use client";

import { useEffect, useState } from "react";
import { getPosts } from "@/services/post.service";
import { likePost, unlikePost } from "@/services/like.service";
import CommentSection from "@/components/CommentSection";
import Image from "next/image";

interface Post {
  id: string;
  caption: string;
  imageUrl: string;
  likesCount: number;
  commentsCount: number;
  likedByMe: boolean;

  author: {
    username: string;
  };
}

export default function FeedPage() {
  const [posts, setPosts] = useState<Post[]>([]);

  useEffect(() => {
    async function loadPosts() {
  try {
    const posts = await getPosts();

    setPosts(posts);
  } catch (error) {
    console.error(error);
    setPosts([]);
  }
}
    loadPosts();
  }, []);

  const handleLike = async (postId: string, likedByMe: boolean) => {
  try {
    if (likedByMe) {
      await unlikePost(postId);
    } else {
      await likePost(postId);
    }

    setPosts((prev) =>
      prev.map((post) => {
        if (post.id !== postId) return post;

        return {
          ...post,
          likedByMe: !likedByMe,
          likesCount: likedByMe
            ? post.likesCount - 1
            : post.likesCount + 1,
        };
      })
    );
  } catch (error) {
    console.error(error);
  }
};

  return (
    <main className="max-w-xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6">Pixly Feed 🚀</h1>
     
      
      {posts.length === 0 ? (
  <div className="text-center text-gray-500 mt-10">
    <p>No posts yet.</p>
    <p>Create your first post! 🚀</p>
  </div>
) : (
  posts.map((post, index) => (
    <div
      key={post.id}
      className="border rounded-xl mb-6 overflow-hidden shadow"
    >
      <div className="p-4 font-semibold">
        @{post.author.username}
      </div>

      <Image
        src={post.imageUrl}
        alt={post.caption}
        width={600}
        height={600}
        className="w-full h-auto rounded-lg"
        priority={index === 0}
      />

      <div className="p-4">
  <p>{post.caption}</p>

  <div className="mt-3 flex items-center gap-4 text-sm text-gray-500">
    <button
      onClick={() => handleLike(post.id, post.likedByMe)}
      className="text-xl hover:scale-110 transition"
    >
      {post.likedByMe ? "❤️" : "🤍"}
    </button>

    <span>{post.likesCount} Likes</span>

    <span>💬 {post.commentsCount} Comments</span>
    </div>

    <CommentSection postId={post.id} />
</div>
    </div>
  ))
)}
    </main>
  );
}
