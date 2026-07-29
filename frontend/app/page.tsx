"use client";

import { useEffect, useState } from "react";

import Navbar from "@/components/Navbar";
import Stories from "@/components/Stories";
import PostCard from "@/components/PostCard";
import { getPosts } from "@/services/post.service";
import type { Post } from "@/types/post";

export default function Home() {
  const [posts, setPosts] = useState<Post[]>([]);

  useEffect(() => {
    const loadPosts = async () => {
      try {
        const data = await getPosts();
        setPosts(data);
      } catch (err) {
        console.error(err);
      }
    };

    loadPosts();
  }, []);

  return (
    <>
      <Navbar />

      <main className="bg-gray-100 min-h-screen">
        <div className="max-w-xl mx-auto py-8">
          <Stories />

          {posts.map((post) => (
            <PostCard
              key={post.id}
              post={post}
            />
          ))}
        </div>
      </main>
    </>
  );
}