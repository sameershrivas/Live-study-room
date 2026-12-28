import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center p-8 bg-gradient-to-b from-white to-gray-100">
      <h1 className="text-4xl font-bold mb-4">Study Room</h1>
      <p className="text-gray-600 mb-8 text-center max-w-md">
        Study together, ask doubts with AI, and stay away from time-wasters.
      </p>

      <div className="flex gap-4">
        <Link
          href="/login"
          className="bg-black text-white px-6 py-3 rounded-lg hover:bg-gray-800"
        >
          Get Started
        </Link>
        <Link
          href="/dashboard"
          className="border border-gray-300 px-6 py-3 rounded-lg hover:bg-gray-50"
        >
          Dashboard
        </Link>
      </div>

      <div className="mt-12 text-sm text-gray-400">
        <Link href="/api/test" className="underline">
          Check API status →
        </Link>
      </div>
    </main>
  );
}