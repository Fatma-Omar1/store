import { useState, useEffect, useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import { searchProducts } from "../api/products.api";
import ProductCard from "../components/ProductCard";

function Shop() {
  const [searchParams] = useSearchParams();

  const categoryFromUrl = searchParams.get("category") || "all";

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState(categoryFromUrl);

  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");

  const [sortBy, setSortBy] = useState("");

  useEffect(() => {
    setSelectedCategory(categoryFromUrl);
  }, [categoryFromUrl]);

  useEffect(() => {
    loadProducts();
  }, [search, selectedCategory, minPrice, maxPrice, sortBy]);

  const loadProducts = async () => {
    try {
      setLoading(true);

      const res = await searchProducts({
        search,
        category: selectedCategory === "all" ? undefined : selectedCategory,
        minPrice,
        maxPrice,
        sort: sortBy,
      });

      setProducts(res.data.products || []);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  const categories = useMemo(() => {
    return ["all", ...new Set(products.map((product) => product.category))];
  }, [products]);

  return (
    <div className="container mx-auto px-6 py-10">
      <div className="grid gap-8 lg:grid-cols-[280px_1fr]">
        {/* Sidebar */}
        <aside className="space-y-6">
          <div>
            <h3 className="mb-3 font-bold">Search</h3>

            <input
              type="text"
              placeholder="Search products..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full rounded-xl border p-3"
            />
          </div>

          <div>
            <h3 className="mb-3 font-bold">Categories</h3>

            <div className="space-y-2">
              {categories.map((category) => (
                <label
                  key={category}
                  className="flex cursor-pointer items-center gap-2"
                >
                  <input
                    type="radio"
                    name="category"
                    value={category}
                    checked={selectedCategory === category}
                    onChange={(e) => setSelectedCategory(e.target.value)}
                  />

                  <span className="capitalize">{category}</span>
                </label>
              ))}
            </div>
          </div>

          <div>
            <h3 className="mb-3 font-bold">Price Range</h3>

            <div className="space-y-2">
              <input
                type="number"
                placeholder="Min Price"
                value={minPrice}
                onChange={(e) => setMinPrice(e.target.value)}
                className="w-full rounded-xl border p-3"
              />

              <input
                type="number"
                placeholder="Max Price"
                value={maxPrice}
                onChange={(e) => setMaxPrice(e.target.value)}
                className="w-full rounded-xl border p-3"
              />
            </div>
          </div>

          <div>
            <h3 className="mb-3 font-bold">Sort By</h3>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="w-full rounded-xl border p-3"
            >
              <option value="">Default</option>

              <option value="price">Price</option>

              <option value="-price">Price Desc</option>
            </select>
          </div>
        </aside>

        {/* Products */}
        <main>
          <div className="mb-6 flex items-center justify-between">
            <h1 className="text-3xl font-bold">Shop</h1>

            <p>{products.length} products found</p>
          </div>

          {loading ? (
            <p>Loading...</p>
          ) : (
            <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
              {products.map((product) => (
                <ProductCard key={product._id} product={product} />
              ))}
            </div>
          )}
        </main>
      </div>
    </div>
  );
}

export default Shop;
