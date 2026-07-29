"use client";

import { useEffect, useState } from "react";
import {
  getComments,
  createComment,
  deleteComment,
} from "@/services/comment.service";

type Comment = {
  id: string;
  text: string;
  user: {
    id: string;
    username: string;
    avatar: string | null;
  };
};

export default function CommentSection({
  postId,
}: {
  postId: string;
}) {
  const [comments, setComments] = useState<Comment[]>([]);
  const user =
  typeof window !== "undefined"
    ? JSON.parse(localStorage.getItem("user") || "null")
    : null;
  const [text, setText] = useState("");

  const loadComments = async () => {
    try {
      const data = await getComments(postId);
      setComments(data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    async function fetchComments() {
      try {
        const data = await getComments(postId);
        setComments(data);
      } catch (err) {
        console.error(err);
      }
    }

    fetchComments();
  }, [postId]);

  const handleComment = async () => {
    if (!text.trim()) return;

    try {
      const comment = await createComment(postId, text);

      setComments((prev) => [...prev, comment]);
      setText("");
    } catch (err) {
      console.error(err);
    }
  };

  const handleDelete = async (commentId: string) => {
  try {
    await deleteComment(commentId);

    setComments((prev) =>
      prev.filter((comment) => comment.id !== commentId)
    );
  } catch (err) {
    console.error(err);
  }
};

  return (
    <div className="px-4 pb-4">
      <div className="space-y-2 mb-3">
  {comments.map((comment) => (
    <div
      key={comment.id}
      className="flex items-center justify-between"
    >
      <p>
        <span className="font-semibold">
          {comment.user.username}
        </span>{" "}
        {comment.text}
      </p>

      {user?.id === comment.user.id && (
        <button
          onClick={() => handleDelete(comment.id)}
          className="text-red-500 text-sm hover:text-red-700"
        >
          Delete
        </button>
      )}
    </div>
  ))}
</div>

      <div className="flex gap-2">
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Add a comment..."
          className="flex-1 border rounded-lg px-3 py-2"
        />

        <button
          onClick={handleComment}
          className="text-blue-600 font-semibold"
        >
          Post
        </button>
      </div>
    </div>
  );
}