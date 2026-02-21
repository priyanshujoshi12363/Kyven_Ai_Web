import PreRegisterButton from "@/components/PreRegisterButton";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-black text-white flex flex-col items-center justify-center px-6">

      {/* Logo / Name */}
      <h1 className="text-5xl md:text-7xl font-bold tracking-wide mb-6">
        KYVEN
      </h1>

      {/* Tagline */}
      <p className="text-lg md:text-xl text-gray-400 text-center max-w-xl mb-10">
        The AI-powered study companion that listens, understands,
        and helps you learn smarter.
      </p>

      {/* Pre-Register Button */}
      <PreRegisterButton />

      {/* Small Note */}
      <p className="text-sm text-gray-500 mt-6">
        Be the first to know when we launch 🚀
      </p>

    </main>
  );
}