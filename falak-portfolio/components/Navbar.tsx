import Link from 'next/link'

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 backdrop-blur bg-[#0f172a]/80 border-b border-gray-800">
      <div className="max-w-7xl mx-auto px-8 py-5 flex justify-between items-center">
        <span className="text-lg font-semibold tracking-wide text-white">
          Falak Shah
        </span>

        <div className="flex gap-8 text-md text-gray-400">
          {['Home', 'About', 'Projects', 'Experience', 'Contact'].map((item) => (
            <Link
              key={item}
              href={item === 'Home' ? '/' : `/${item.toLowerCase()}`}
              className="hover:text-indigo-400 transition"
            >
              {item}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  )
}


