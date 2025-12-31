import "../styles/globals.css";
import { CartProvider } from "../context/CartContext";
import Footer from "../components/Footer";

export default function App({ Component, pageProps }) {
  return (
    <CartProvider>
      <div className="flex flex-col min-h-screen">
        
        {/* Page content */}
        <main className="flex-grow">
          <Component {...pageProps} />
        </main>

        {/* Footer */}
        <Footer />
      </div>
    </CartProvider>
  );
}
