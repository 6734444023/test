import Link from 'next/link';

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center h-screen bg-green-100">
      <h1 className="text-9xl font-bold text-green-800 mb-8">VEGGIES</h1>
      <Link href="/select">
        <button className="px-8 py-4 text-2xl font-bold text-white bg-green-600 rounded-lg hover:bg-green-700 transition-colors cursor-pointer">
          Start
        </button>
      </Link>
    </div>
  );
}
