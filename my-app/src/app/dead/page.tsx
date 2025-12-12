import Link from 'next/link';

export default function DeadPage() {
  return (
    <div className="flex flex-col items-center justify-center h-screen bg-black text-red-600">
      <h1 className="text-9xl font-bold mb-8">DEAD</h1>
      <Link href="/" className="text-6xl p-4 bg-white rounded-full hover:bg-gray-200 transition-colors">
        🏠
      </Link>
    </div>
  );
}
