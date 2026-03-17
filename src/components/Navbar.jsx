import { Film } from "lucide-react";

export default function Navbar() {
  return (
    <nav className="bg-gray-900 border-b border-gray-700 sticky top-0 z-50 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 py-4 flex items-center gap-3">
        <Film className="text-yellow-400 w-7 h-7" />
        <h1 className="text-2xl font-bold text-white tracking-tight">
          CineRate
          <span className="text-yellow-400">.</span>
        </h1>
        <span className="ml-2 text-gray-400 text-sm hidden sm:block">
          Discover &amp; Rate Movies
        </span>
      </div>
    </nav>
  );
}
