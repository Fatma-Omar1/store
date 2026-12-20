import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import Button from "../components/common/Button";
import { addReview, getProductById, getProducts } from "../api/products.api";
import ProductCard from "../components/ProductCard";

export default function ProductDetails() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [activeTab, setActiveTab] = useState("description");
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState("");
  const [relatedProducts, setRelatedProducts] = useState([]);

  useEffect(() => {
    loadProduct();
  }, [id]);

  const loadProduct = async () => {
    try {
      const res = await getProductById(id);
          const currentProduct = res.data.product;

      setProduct(currentProduct);

      const productsRes = await getProducts();

      const allProducts = productsRes.data.products || [];

      const related = allProducts.filter(
        (item) =>
          item.category === currentProduct.category &&
          item._id !== currentProduct._id,
      );

      setRelatedProducts(related.slice(0, 4));
    } catch (error) {
      console.log(error);
    }
  };

  if (!product) {
    return <div>Loading...</div>;
  }

  const image = product?.images?.[0]?.url || "https://placehold.co/600x600";

  const handleSubmitReview = async () => {
    try {
      await addReview(product._id, {
        rating,
        comment,
      });

      alert("Review submitted");
    } catch (error) {
      console.log(error);
    }
  };
  return (
    <>
      <section className="container mx-auto px-6 py-12">
        <div className="grid gap-10 lg:grid-cols-2">
          {/* Image */}
          <div>
            <img
              src={image}
              alt={product.name}
              className="w-full rounded-3xl border border-[var(--nav-border)]"
            />
          </div>

          {/* Content */}
          <div>
            <span className="rounded-full bg-[var(--mint-mist)] px-3 py-1 text-sm text-[var(--main-color)]">
              {product.category}
            </span>

            <h1 className="mt-4 text-4xl font-bold">{product.name}</h1>

            <p className="mt-4 text-2xl font-bold text-[var(--main-color)]">
              EGP {product.price}
            </p>

            <p className="mt-6 opacity-70">{product.description}</p>

            <Button disabled={product.stock === 0} className="mt-5 w-full">
              {product.stock > 0 ? "Add To Cart" : "Out of Stock"}
            </Button>
          </div>
        </div>
      </section>
      <section className="container mx-auto px-6 py-12">
        <div className="mt-16 border-b border-[var(--nav-border)]">
          <button
            onClick={() => setActiveTab("description")}
            className={`px-6 py-3 ${
              activeTab === "description"
                ? "border-b-2 border-[var(--main-color)] text-[var(--main-color)]"
                : ""
            }`}
          >
            Description
          </button>

          <button
            onClick={() => setActiveTab("reviews")}
            className={`px-6 py-3 ${
              activeTab === "reviews"
                ? "border-b-2 border-[var(--main-color)] text-[var(--main-color)]"
                : ""
            }`}
          >
            Reviews ({product.numReviews})
          </button>
        </div>
        <div className="mt-6">
          {activeTab === "description" ? (
            <p>{product.description}</p>
          ) : (
            <div className="mt-8">
              {/* Rating Summary */}
              <div className="mb-8 rounded-2xl border border-[var(--nav-border)] bg-[var(--nav-bg)] p-6">
                <h3 className="text-2xl font-bold">
                  {product.averageRating || 0}
                </h3>

                <p className="mt-2 text-sm opacity-70">
                  Based on {product.numReviews || 0} reviews
                </p>
              </div>

              {/* Write Review */}
              <div className="mb-10">
                <h3 className="mb-4 text-xl font-semibold">Write a Review</h3>

                <div className="mb-4 flex gap-2">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setRating(star)}
                      className={`text-3xl ${
                        star <= rating ? "text-yellow-500" : "text-gray-300"
                      }`}
                    >
                      ★
                    </button>
                  ))}
                </div>

                <textarea
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  rows="4"
                  placeholder="Share your thoughts..."
                  className="
        w-full rounded-2xl
        border border-[var(--nav-border)]
        bg-[var(--nav-bg)]
        p-4
        outline-none
      "
                />

                <button
                  onClick={handleSubmitReview}
                  className="
        mt-4 rounded-xl
        bg-[var(--main-color)]
        px-6 py-3
        font-semibold
        text-white
      "
                >
                  Submit Review
                </button>
              </div>

              {/* Reviews List */}
              <div className="space-y-5">
                {product.reviews?.map((review) => (
                  <div
                    key={review._id}
                    className="
          rounded-2xl
          border border-[var(--nav-border)]
          bg-[var(--nav-bg)]
          p-5
        "
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="font-bold">
                          {review.user?.username ||
                            review.user?.name ||
                            "Anonymous"}
                        </h4>

                        <p className="text-sm opacity-60">
                          {new Date(review.createdAt).toLocaleDateString()}
                        </p>
                      </div>

                      <div className="flex">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <span
                            key={star}
                            className={
                              star <= review.rating
                                ? "text-yellow-500"
                                : "text-gray-300"
                            }
                          >
                            ★
                          </span>
                        ))}
                      </div>
                    </div>

                    <p className="mt-4">{review.comment}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
      <section className="container mx-auto px-6 py-12">
        

  <div className="mb-8">
    <h2 className="text-3xl font-bold">
      Related Products
    </h2>

    <p className="mt-2 opacity-70">
      You may also like these products.
    </p>
  </div>

  <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
    {relatedProducts.map((item) => (
      <ProductCard
        key={item._id}
        product={item}
      />
    ))}
  </div>
      </section>
    </>
  );
}
