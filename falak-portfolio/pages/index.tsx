export default function Home() {
  return (
    <section className="max-w-7xl mx-auto px-8 min-h-screen flex items-center">
      <div>
        <p className="text-indigo-400 text-lg mb-4 tracking-wide">
          Information Technology Undergraduate
        </p>

        <h1 className="text-5xl md:text-6xl font-bold leading-tight text-white">
          Hi, I’m Falak Shah
        </h1>

        <p className="mt-6 max-w-2xl text-lg text-gray-400 leading-relaxed">
          I build modern, responsive web applications using React,
          Next.js, and the MERN stack. Passionate about clean UI,
          problem solving, and real-world development.
        </p>

        <div className="mt-10 flex gap-4">
          <a
            href="/projects"
            className="px-6 py-3 rounded-lg bg-indigo-500 hover:bg-indigo-600
                       text-white text-sm transition shadow-lg shadow-indigo-500/30"
          >
            View Projects
          </a>

          <a
            href="/contact"
            className="px-6 py-3 rounded-lg border border-gray-700
                       text-gray-300 hover:border-indigo-400 hover:text-white
                       transition text-sm"
          >
            Contact Me
          </a>
        </div>
        

      </div>
    </section>
  )
}
