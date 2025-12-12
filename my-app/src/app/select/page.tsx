import Link from 'next/link';

export default function SelectPage() {
  return (
    <div className="relative flex w-full h-screen">
      {/* Home Button */}
      <Link href="/" className="absolute top-4 right-4 z-10 text-4xl p-2 bg-white rounded-full shadow-lg hover:bg-gray-100 no-underline">
        🏠
      </Link>

      {/* Blue Square (Left) - Broccoli Escape */}
      <Link href="/game/broccoli" className="w-1/2 h-full bg-blue-500 relative hover:bg-blue-600 transition-colors cursor-pointer group block">
        <div className="absolute bottom-10 left-10 flex flex-col items-start">
           <div className="mb-2 ml-10 text-4xl font-bold text-white">escape</div>
           <div className="text-9xl">🥦</div>
        </div>
      </Link>

      {/* Red Square (Right) - Knife Cut */}
      <Link href="/game/knife" className="w-1/2 h-full bg-red-500 relative hover:bg-red-600 transition-colors cursor-pointer group block">
        <div className="absolute bottom-10 right-10 flex flex-col items-end">
           <div className="mb-2 mr-10 text-4xl font-bold text-white">cut</div>
           <div className="text-9xl">🔪</div>
        </div>
      </Link>
    </div>
  );
}
