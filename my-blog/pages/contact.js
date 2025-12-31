import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function Contact() {
  return (
    <>
      <Navbar />
      <div className="max-w-4xl mx-auto px-6 py-16 text-center">
        <h1 className="text-4xl font-bold mb-4">Contact</h1>
        <p className="text-gray-600 text-lg">
          Email: nextblog@example.com
        </p>
      </div>
      <Footer />
    </>
  );
}
