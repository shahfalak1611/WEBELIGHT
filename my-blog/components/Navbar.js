// components/Navbar.js
import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="bg-indigo-600 text-white px-8 py-4 flex justify-between items-center">
      <h1 className="text-2xl font-bold">NextBlog</h1>
      <div className="space-x-6 text-lg">
        <Link href="/">Home</Link>
        <Link href="/about">About</Link>
        <Link href="/contact">Contact</Link>
      </div>
    </nav>
  );
}
