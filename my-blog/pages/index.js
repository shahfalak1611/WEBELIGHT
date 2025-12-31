// pages/index.js
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import PostCard from "../components/PostCard";
import { posts } from "../data/posts";

export async function getStaticProps() {
  return {
    props: { posts },
  };
}

export default function Home({ posts }) {
  return (
    <>
      <Navbar />

      <header className="bg-indigo-50 py-16 text-center">
        <h1 className="text-5xl font-bold mb-4">Modern Next.js Blog</h1>
        <p className="text-gray-600 text-lg">
          Static Site Generation & Dynamic Routes
        </p>
      </header>

      <main className="max-w-6xl mx-auto px-6 py-12 grid md:grid-cols-2 gap-8">
        {posts.map((post) => (
          <PostCard key={post.id} post={post} />
        ))}
      </main>

      <Footer />
    </>
  );
}
