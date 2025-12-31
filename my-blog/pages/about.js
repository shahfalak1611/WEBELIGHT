import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function About() {
  return (
    <>
      <Navbar />
      <div className="max-w-4xl mx-auto px-6 py-16 text-center">
        <h1 className="text-4xl font-bold mb-4">About This Project</h1>
        <p className="text-gray-600 text-lg">
          This blog is built using Next.js with Static Site Generation
          and Dynamic Routing as a mini project.
        </p>
      </div>
      <Footer />
    </>
  );
}
