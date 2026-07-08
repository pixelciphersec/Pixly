import PhoneMockup from "./PhoneMockup";

export default function Hero() {
  return (
    <section className="min-h-[85vh] flex items-center justify-center px-10">
      <div className="grid md:grid-cols-2 gap-16 items-center max-w-7xl">

        <div>
          <h1 className="text-6xl font-bold leading-tight">
            Share your
            <span className="text-blue-600"> moments.</span>
          </h1>

          <p className="mt-6 text-lg text-gray-600">
            Pixly lets you connect with friends,
            share memories, and discover inspiring creators.
          </p>

          <button className="mt-10 px-8 py-4 bg-blue-600 text-white rounded-xl hover:bg-blue-700">
            Join Pixly
          </button>
        </div>

        <div className="flex justify-center">
          <PhoneMockup />
        </div>

      </div>
    </section>
  );
}