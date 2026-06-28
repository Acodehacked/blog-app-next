import Link from 'next/link';

export default function Navbar() {
  return (
    <nav className="flex items-center justify-between px-8 py-4 bg-white border-b border-gray-100 sticky top-0 z-50">
      <Link href="/" className="text-2xl font-black italic text-gray-900 tracking-tight">
        Blog App
      </Link>
      <div className="hidden md:flex items-center gap-8">
        <Link href="/" className="text-sm text-gray-600 hover:text-gray-900 transition-colors">Home</Link>
        <Link href="#" className="text-sm text-gray-600 hover:text-gray-900 transition-colors">Trends</Link>
        <Link href="#" className="text-sm text-gray-600 hover:text-gray-900 transition-colors">Fashion</Link>
        <Link href="#" className="text-sm text-gray-600 hover:text-gray-900 transition-colors">Resources</Link>
        <Link href="#" className="text-sm text-gray-600 hover:text-gray-900 transition-colors">Abouts</Link>
      </div>
      <button className="px-5 py-2 bg-gray-900 text-white text-sm rounded-full hover:bg-gray-700 transition-colors cursor-pointer">
        Sign in
      </button>
    </nav>
  );
}
