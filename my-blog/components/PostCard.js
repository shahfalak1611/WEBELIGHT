// components/PostCard.js
import Link from "next/link";

export default function PostCard({ post }) {
  return (
    <div className="bg-white rounded-xl shadow-md hover:shadow-xl transition overflow-hidden">
      <img
        src={post.image}
        alt={post.title}
        className="h-52 w-full object-cover"
      />
      <div className="p-6">
        <h2 className="text-2xl font-semibold mb-2">{post.title}</h2>
        <p className="text-gray-600 mb-4">{post.excerpt}</p>
        <Link
          href={`/posts/${post.id}`}
          className="text-indigo-600 font-semibold hover:underline"
        >
          Read More →
        </Link>
      </div>
    </div>
  );
}

