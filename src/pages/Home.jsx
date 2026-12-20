import Hero from "../components/Hero";
import CategoriesSection from "../components/CategoriesSection";
import FeaturedProducts from "../components/FeaturedProducts";
import { Search, ShoppingCart, Truck } from "lucide-react";

function Home() {
  return (
    <div>
      <Hero />
      <CategoriesSection />
      <FeaturedProducts />
      {/* How It Works */}
      <section className="container mx-auto px-6 py-20">
        <h2 className="mb-12 text-center text-4xl font-bold text-[var(--nav-text)]">
          How It Works
        </h2>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          <div className="rounded-3xl border border-[var(--nav-border)] bg-[var(--nav-bg)] p-8 text-center shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
            <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-[var(--mint-mist)] text-[var(--main-color)]">
              <Search size={28} />
            </div>

            <h3 className="mb-3 text-xl font-bold text-[var(--nav-text)]">
              Browse Products
            </h3>

            <p className="text-sm text-[var(--nav-text)]/70">
              Explore our wide range of premium products.
            </p>
          </div>

          <div className="rounded-3xl border border-[var(--nav-border)] bg-[var(--nav-bg)] p-8 text-center shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
            <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-[var(--mint-mist)] text-[var(--main-color)]">
              <ShoppingCart size={28} />
            </div>

            <h3 className="mb-3 text-xl font-bold text-[var(--nav-text)]">
              Add to Cart
            </h3>

            <p className="text-sm text-[var(--nav-text)]/70">
              Select your favorites and add them to your cart.
            </p>
          </div>

          <div className="rounded-3xl border border-[var(--nav-border)] bg-[var(--nav-bg)] p-8 text-center shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
            <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-[var(--mint-mist)] text-[var(--main-color)]">
              <Truck size={28} />
            </div>

            <h3 className="mb-3 text-xl font-bold text-[var(--nav-text)]">
              Order & Receive
            </h3>

            <p className="text-sm text-[var(--nav-text)]/70">
              Place your order and get it delivered to your doorstep.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;
