import Link from "next/link";
import { useCart } from "../context/CartContext";

export default function Navbar() {
  const { cart } = useCart();

  return (
    <nav className="bg-indigo-600 text-white px-8 py-4 flex justify-between">
      <h1 className="text-2xl font-bold">NextShop</h1>
      <div className="space-x-6">
        <Link href="/">Home</Link>
        <Link href="/products">Products</Link>
        <Link href="/cart">Cart ({cart.length})</Link>
      </div>
    </nav>
  );
}
