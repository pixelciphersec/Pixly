import Navbar from "@/components/Navbar";
import Stories from "@/components/Stories";
import PostCard from "@/components/PostCard";

export default function Home() {
  return (
    <>
      <Navbar />

      <main className="bg-gray-100 min-h-screen">
        <div className="max-w-xl mx-auto py-8">
          <Stories />

          <PostCard
            username="Abbas"
            likes={1245}
            caption="Exploring Pixly 🚀"
          />

          <PostCard
            username="Sarah"
            likes={842}
            caption="Beautiful sunset today 🌅"
          />

          <PostCard
            username="Alex"
            likes={2231}
            caption="Weekend vibes ✨"
          />
        </div>
      </main>
    </>
  );
}