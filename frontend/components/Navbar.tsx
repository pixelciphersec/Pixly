export default function Navbar() {
  return (
    <nav className="sticky top-0 bg-white border-b z-50">
      <div className="max-w-5xl mx-auto flex justify-between items-center px-6 py-4">

        <h1 className="text-2xl font-bold text-blue-600">
          Pixly
        </h1>

        <div className="flex gap-6 text-2xl cursor-pointer">
          🔍
          ❤️
          💬
        </div>

      </div>
    </nav>
  );
}