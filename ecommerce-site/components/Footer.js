export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-6xl mx-auto px-6 py-10 grid md:grid-cols-2 gap-8">
        
        {/* Brand */}
        <div>
          <h2 className="text-2xl font-bold text-white mb-3">NextShop</h2>
          <p className="text-sm">
            A simple e-commerce mini project built using Next.js,
            showcasing SSG, dynamic routing, and cart functionality.
          </p>
        </div>

       

        {/* Info */}
        <div>
          <h3 className="text-lg font-semibold text-white ml-60 mb-3">Project Info</h3>
          <p className="text-sm ml-60">
            Built for learning purposes using modern web technologies.
          </p>
        </div>
      </div>

      <div className="border-t border-gray-700 text-center py-4 text-sm">
        © 2025 NextShop. All rights reserved.
      </div>
    </footer>
  );
}
