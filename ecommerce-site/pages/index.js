import Link from "next/link";

export default function Home() {
  return (
    <div>
      {/* HERO SECTION */}
      <section className="bg-gradient-to-r from-gray-600 to-blue-400 text-white">
        <div className="max-w-7xl mx-auto px-6 py-24 text-center">
          <h1 className="text-4xl md:text-6xl font-extrabold mb-6">
            Shop Smart. Shop Modern.
          </h1>
          <p className="text-lg md:text-xl mb-8 max-w-2xl mx-auto">
            Discover high-quality products with a seamless shopping experience
            built using Next.js.
          </p>
          <Link
            href="/products/1"
            className="inline-block bg-white text-indigo-600 px-8 py-3 rounded-full font-semibold hover:bg-gray-100 transition"
          >
            Shop Now
          </Link>
        </div>
      </section>

      {/* FEATURES */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <h2 className="text-3xl font-bold text-center mb-12">
          Why Choose NextShop?
        </h2>

        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-white p-8 rounded-xl shadow hover:shadow-lg transition">
            <h3 className="text-xl font-semibold mb-3">Fast Performance</h3>
            <p className="text-gray-600">
              Built using Static Site Generation (SSG) for lightning-fast load
              times.
            </p>
          </div>

          <div className="bg-white p-8 rounded-xl shadow hover:shadow-lg transition">
            <h3 className="text-xl font-semibold mb-3">Modern UI</h3>
            <p className="text-gray-600">
              Clean, responsive, and professional design using Tailwind CSS.
            </p>
          </div>

          <div className="bg-white p-8 rounded-xl shadow hover:shadow-lg transition">
            <h3 className="text-xl font-semibold mb-3">Smart Cart</h3>
            <p className="text-gray-600">
              Smooth cart experience using React Context for global state.
            </p>
          </div>
        </div>
      </section>

      

      {/* CTA */}
      <section className="bg-sky-500 text-white py-20 text-center">
        <h2 className="text-3xl font-bold mb-4">
          Ready to Experience Modern Shopping?
        </h2>
        <p className="mb-8 text-lg">
          Explore our products and build your cart today.
        </p>
        <Link
          href="/products/1"
          className="inline-block bg-white text-indigo-600 px-8 py-3 rounded-full font-semibold hover:bg-gray-100 transition"
        >
          Get Started
        </Link>
      </section>
    </div>
  );
}
