// pages/posts/[id].js
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import { posts } from "../../data/posts";

export async function getStaticPaths() {
  const paths = posts.map((post) => ({
    params: { id: post.id },
  }));
  return { paths, fallback: false };
}

export async function getStaticProps({ params }) {
  const post = posts.find((p) => p.id === params.id);
  return { props: { post } };
}

export default function Post({ post }) {
  return (
    <>
      <Navbar />

      <div className="max-w-4xl mx-auto px-6 py-12">
        <h1 className="text-4xl font-bold mb-4">{post.title}</h1>
        <p className="text-gray-500 mb-6">{post.date}</p>

        <img
          src={post.image}
          alt={post.title}
          className="rounded-xl mb-8"
        />

        <p className="text-lg text-gray-700 leading-relaxed">
          {post.content}
        </p>
      </div>

      <Footer />
    </>
  );
}
