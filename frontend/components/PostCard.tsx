type Post = {
  username: string;
  likes: number;
  caption: string;
};

export default function PostCard({
  username,
  likes,
  caption,
}: Post) {
  return (
    <div className="bg-white rounded-2xl shadow border overflow-hidden mb-6">

      <div className="flex items-center justify-between p-4">

        <div className="flex items-center">

          <div className="w-10 h-10 rounded-full bg-blue-500"></div>

          <div className="ml-3">
            <h3 className="font-semibold">{username}</h3>
            <p className="text-sm text-gray-500">@{username.toLowerCase()}</p>
          </div>

        </div>

        <button>⋮</button>

      </div>

      <div className="h-80 bg-gray-300"></div>

      <div className="flex gap-6 text-2xl px-4 py-3">
        ❤️ 💬 📤
      </div>

      <p className="px-4 font-semibold">
        {likes.toLocaleString()} likes
      </p>

      <p className="px-4 py-3">
        <span className="font-semibold">
          {username}
        </span>{" "}
        {caption}
      </p>

    </div>
  );
}