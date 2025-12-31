import Link from "next/link";

export default function ProductCard({ product }) {
  return (
    <div className="bg-white rounded-xl shadow hover:shadow-xl transition">
      <img src={product.image} className="h-48 w-full object-cover rounded-t-xl" />
      <div className="p-4">
        <h2 className="text-xl font-semibold">{product.name}</h2>
        <p className="text-gray-600">₹{product.price}</p>
        <Link
          href={`/products/${product.id}`}
          className="text-indigo-600 font-semibold mt-2 inline-block"
        >
          View Details →
        </Link>
      </div>
    </div>
  );
}
