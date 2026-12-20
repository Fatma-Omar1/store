import { useEffect, useState } from "react";
import { getProducts } from "../api/products.api";
import ProductCard from "./ProductCard";

function FeaturedProducts() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    loadProducts();
  }, []);

  const loadProducts = async () => {
    try {
      const res = await getProducts();
      setProducts(res.data.products || []);
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <section className="container mx-auto px-6 py-20">
      <div className="flex items-center justify-between">
        <h2 className="text-4xl font-bold">
          Featured Products
        </h2>

        <span className="text-[var(--main-color)]">
          View All
        </span>
      </div>

      <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {products.slice(0, 5).map((product) => (
          <ProductCard
            key={product._id}
            product={product}
          />
        ))}
      </div>
    </section>
  );
}

export default FeaturedProducts;