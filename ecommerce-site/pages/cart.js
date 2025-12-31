import Navbar from "../components/Navbar";
import { useCart } from "../context/CartContext";

export default function Cart() {
  const { cart } = useCart();

  return (
    <>
      <Navbar />
      <div className="max-w-4xl mx-auto p-8">
        <h1 className="text-3xl font-bold mb-6">Your Cart</h1>
        {cart.length === 0 && <p>Cart is empty.</p>}
        {cart.map((item, i) => (
          <div key={i} className="border-b py-4">
            {item.name} - ₹{item.price}
          </div>
        ))}
      </div>
    </>
  );
}
