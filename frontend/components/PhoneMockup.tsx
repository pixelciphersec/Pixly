export default function PhoneMockup() {
  return (
    <div className="w-72 rounded-3xl border-8 border-black bg-white shadow-2xl overflow-hidden">
      <div className="bg-gray-100 p-4 border-b">
        <h2 className="font-bold text-center">Pixly</h2>
      </div>

      <div className="p-4 space-y-4">
        <div className="rounded-xl bg-gray-200 h-40"></div>

        <div>
          <div className="h-4 bg-gray-300 rounded w-1/2 mb-2"></div>
          <div className="h-3 bg-gray-200 rounded w-full"></div>
        </div>

        <div className="rounded-xl bg-gray-200 h-40"></div>
      </div>
    </div>
  );
}