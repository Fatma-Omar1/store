import { Heart } from "lucide-react";
import { Link } from "react-router-dom";
import Button from "./common/Button";

function ProductCard({ product }) {
  const image = product?.images?.[0]?.url || "https://placehold.co/400x300";

  const hasDiscount =
    product.discountPrice && product.discountPrice < product.price;

  const discountPercentage = hasDiscount
    ? Math.round(
        ((product.price - product.discountPrice) / product.price) * 100,
      )
    : 0;

  return (
    <article
      className="
        overflow-hidden
        rounded-3xl
        border border-[var(--nav-border)]
        bg-[var(--nav-bg)]
        shadow-sm
        transition-all duration-300
        hover:-translate-y-1
        hover:shadow-xl
      "
    >
      {/* Header */}
      <div className="flex items-center justify-between p-4">
        <span className="rounded-full bg-[var(--mint-mist)] px-3 py-1 text-xs font-medium capitalize text-[var(--main-color)]">
          {product.category}
        </span>

        <button>
          <Heart size={18} />
        </button>
      </div>

      {/* Image */}
      <div className="px-4">
        <img
          src={image}
          alt={product.name}
          className="h-60 w-full rounded-2xl object-cover"
        />
      </div>

      {/* Content */}

      <div className="p-4">
        <Link to={`/products/${product._id}`}>
          <h3 className="line-clamp-1 text-lg font-semibold">{product.name}</h3>

          <p className="mt-2 line-clamp-2 text-sm opacity-70">
            {product.shortDescription}
          </p>

          <div className="mt-4 flex items-center gap-2">
            {hasDiscount ? (
              <>
                <span className="text-xl font-bold text-[var(--main-color)]">
                  ${product.discountPrice}
                </span>

                <span className="text-sm line-through opacity-50">
                  ${product.price}
                </span>

                <span className="rounded-full bg-red-100 px-2 py-1 text-xs text-red-600">
                  -{discountPercentage}%
                </span>
              </>
            ) : (
              <span className="text-xl font-bold text-[var(--main-color)]">
                ${product.price}
              </span>
            )}
          </div>
        </Link>
        <Button disabled={product.stock === 0} className="mt-5 w-full">
          {product.stock > 0 ? "Add To Cart" : "Out of Stock"}
        </Button>
      </div>
    </article>
  );
}

export default ProductCard;
