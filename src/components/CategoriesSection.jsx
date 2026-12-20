import { useEffect, useState } from "react";
import { getProducts } from "../api/products.api";
import { Link } from "react-router-dom";

function CategoriesSection() {
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    loadCategories();
  }, []);

  const loadCategories = async () => {
    try {
      const res = await getProducts();

      const products = res.data.products || [];

      const categoryMap = {};

      products.forEach((product) => {
        const category = product.category;

        if (!categoryMap[category]) {
          categoryMap[category] = 0;
        }

        categoryMap[category]++;
      });

      const categoriesData = Object.entries(categoryMap).map(
        ([name, count]) => ({
          name,
          count,
        })
      );

      setCategories(categoriesData);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <section
      id="categories"
      className="container mx-auto px-6 py-20"
    >
      <h2 className="text-center text-4xl font-bold">
        Shop by Category
      </h2>

      <p className="mt-3 text-center opacity-70">
        Browse our wide range of categories
      </p>

      <div className="mt-10 grid gap-6 md:grid-cols-3 lg:grid-cols-4">
        {categories.map((category) => (
          <Link   to={`/shop?category=${encodeURIComponent(category.name)}`}

            key={category.name}
            className="
              rounded-3xl
              border
              border-[var(--nav-border)]
              bg-[var(--nav-bg)]
              p-8
              text-center
              transition
              hover:-translate-y-1
              hover:border-[var(--main-color)]
            "
          >
            <h3 className="text-lg font-semibold capitalize">
              {category.name}
            </h3>

            <p className="mt-2 text-sm opacity-70">
              {category.count} products
            </p>
          </Link>
        ))}
      </div>
    </section>
  );
}

export default CategoriesSection;