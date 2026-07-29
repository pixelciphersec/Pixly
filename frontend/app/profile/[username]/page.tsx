"use client";

import { use, useEffect, useState } from "react";
import { getUserProfile } from "@/services/user.service";
import { followUser, unfollowUser } from "@/services/follow.service";

interface Profile {
  id: string;
  name: string | null;
  username: string;
  email: string;
  bio: string | null;
  avatar: string | null;
  isFollowing: boolean;

  _count: {
    posts: number;
    followers: number;
    following: number;
  };

  posts: {
    id: string;
    imageUrl: string;
    caption: string;
  }[];
}

export default function ProfilePage({
  params,
}: {
  params: Promise<{ username: string }>;
}) {
  const { username } = use(params);

  const [profile, setProfile] = useState<Profile | null>(null);

  const [isOwnProfile, setIsOwnProfile] = useState(false);

  const handleFollow = async () => {
    if (!profile) return;

    try {
      if (profile.isFollowing) {
        await unfollowUser(profile.id);

        setProfile({
          ...profile,
          isFollowing: false,
          _count: {
            ...profile._count,
            followers: profile._count.followers - 1,
          },
        });
      } else {
        await followUser(profile.id);

        setProfile({
          ...profile,
          isFollowing: true,
          _count: {
            ...profile._count,
            followers: profile._count.followers + 1,
          },
        });
      }
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const data = await getUserProfile(username);
        setProfile(data);

        const currentUser = JSON.parse(
  localStorage.getItem("user") || "{}"
);

setIsOwnProfile(currentUser.id === data.id);

      } catch (err) {
        console.error(err);
      }
    };

    fetchProfile();
  }, [username]);

  if (!profile) {
    return (
      <div className="p-8 text-center">
        Loading...
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto p-8">
      {/* Header */}
      <div className="flex gap-8 items-center">
        <img
          src={
            profile.avatar ||
            "https://placehold.co/150x150?text=Avatar"
          }
          alt={profile.username}
          className="w-36 h-36 rounded-full object-cover border"
        />

        <div className="flex-1">
          {/* Username + Follow Button */}
          <div className="flex items-center gap-4">
            <h1 className="text-3xl font-bold">
              {profile.username}
            </h1>
        {isOwnProfile ? (
  <button
    className="px-5 py-2 rounded-lg bg-gray-200 hover:bg-gray-300 font-semibold"
  >
    Edit Profile
  </button>
) : (
  <button
    onClick={handleFollow}
    className={`px-5 py-2 rounded-lg font-semibold transition ${
      profile.isFollowing
        ? "bg-gray-300 hover:bg-gray-400 text-black"
        : "bg-blue-600 hover:bg-blue-700 text-white"
    }`}
  >
    {profile.isFollowing ? "Following" : "Follow"}
  </button>
)}
          </div>

          {/* Display Name */}
          {profile.name && (
            <p className="mt-4 text-lg font-semibold">
              {profile.name}
            </p>
          )}

          {/* Bio */}
          <p className="mt-2 text-gray-700">
            {profile.bio || "No bio yet"}
          </p>

          {/* Stats */}
          <div className="flex gap-8 mt-6 font-semibold">
            <span>
              <strong>{profile._count.posts}</strong> Posts
            </span>

            <span>
              <strong>{profile._count.followers}</strong> Followers
            </span>

            <span>
              <strong>{profile._count.following}</strong> Following
            </span>
          </div>
        </div>
      </div>

      {/* Posts */}
      <h2 className="text-2xl font-bold mt-12 mb-6">
        Posts
      </h2>

      <div className="grid grid-cols-3 gap-4">
        {profile.posts.length > 0 ? (
          profile.posts.map((post) => (
            <img
              key={post.id}
              src={post.imageUrl}
              alt={post.caption}
              className="aspect-square object-cover rounded-lg"
            />
          ))
        ) : (
          <p className="col-span-3 text-center text-gray-500">
            No posts yet.
          </p>
        )}
      </div>
    </div>
  );
}