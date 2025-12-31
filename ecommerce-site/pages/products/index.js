import Navbar from "../../components/Navbar";
import ProductCard from "../../components/ProductCard";
import { products } from "../../data/products";

export async function getStaticProps() {
  return { props: { products } };
}

export default function Products({ products }) {
  return (
    <>
      <Navbar />
      <div className="max-w-6xl mx-auto p-8 grid md:grid-cols-3 gap-8">
        {products.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </>
  );
}
