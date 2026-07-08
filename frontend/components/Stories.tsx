const users = [
  "Abbas",
  "Alex",
  "Sarah",
  "John",
  "Emma",
  "Pixel",
  "Noah",
];

export default function Stories() {
  return (
    <div className="bg-white rounded-2xl shadow-sm border p-4 mb-6">
      <div className="flex gap-4 overflow-x-auto">
        {users.map((user) => (
          <div
            key={user}
            className="flex flex-col items-center min-w-[70px]"
          >
            <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-pink-500 via-orange-400 to-yellow-400 p-1">
              <div className="bg-white rounded-full w-full h-full flex items-center justify-center">
                <div className="w-12 h-12 rounded-full bg-gray-300"></div>
              </div>
            </div>

            <p className="text-xs mt-2">{user}</p>
          </div>
        ))}
      </div>
    </div>
  );
}