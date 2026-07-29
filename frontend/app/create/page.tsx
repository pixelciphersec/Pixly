"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { uploadImage } from "@/services/upload.service";
import { createPost } from "@/services/post.service";

export default function CreatePostPage() {
  const [caption, setCaption] = useState("");
  const router = useRouter();
  const [image, setImage] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);

  const handleUpload = async () => {
  if (!image) {
    alert("Please choose an image");
    return;
  }

  try {
    setLoading(true);

    const imageUrl = await uploadImage(image);

await createPost({
  caption,
  imageUrl,
});

alert("Post created successfully!");

router.push("/");

    console.log(imageUrl);
  } catch (err) {
    console.error(err);
    alert("Upload failed");
  } finally {
    setLoading(false);
  }
};
  
  return (
    <div className="max-w-xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6">
        Create Post
      </h1>

      <div className="space-y-5">

        <input
          type="file"
          accept="image/*"
          onChange={(e) =>
            setImage(e.target.files?.[0] || null)
          }
        />

        {image && (
          <div className="rounded-lg border p-3">
            <p className="font-medium">Selected Image</p>

            <img
              src={URL.createObjectURL(image)}
              alt="Preview"
              className="mt-3 rounded-lg w-full max-h-96 object-cover"
            />
          </div>
        )}

        <textarea
          value={caption}
          onChange={(e) => setCaption(e.target.value)}
          placeholder="Write a caption..."
          rows={4}
          className="w-full border rounded-lg p-3"
        />

        <button
          onClick={handleUpload}
          disabled={loading}
          className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 disabled:opacity-50"
>
          {loading ? "Uploading..." : "Post"}
        </button>

      </div>
    </div>
  );
}