import Navbar from "../../components/Navbar";
import { products } from "../../data/products";
import { useCart } from "../../context/CartContext";

export async function getStaticPaths() {
  return {
    paths: products.map(p => ({ params: { id: p.id } })),
    fallback: false
  };
}

export async function getStaticProps({ params }) {
  const product = products.find(p => p.id === params.id);
  return { props: { product } };
}

export default function Product({ product }) {
  const { addToCart } = useCart();

  return (
    <>
      <Navbar />
      <div className="max-w-4xl mx-auto p-8">
        <img src={product.image} className="rounded-xl mb-6" />
        <h1 className="text-4xl font-bold">{product.name}</h1>
        <p className="text-gray-600 my-4">{product.description}</p>
        <p className="text-xl font-semibold mb-4">₹{product.price}</p>
        <button
          onClick={() => addToCart(product)}
          className="bg-indigo-600 text-white px-6 py-3 rounded-lg"
        >
          Add to Cart
        </button>
      </div>
    </>
  );
}
