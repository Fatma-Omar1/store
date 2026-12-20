import { ArrowRight } from "lucide-react";
import { NavLink } from "react-router-dom";

function Hero() {
  return (
    <section className="container mx-auto px-6 py-20">
      <div className="grid items-center gap-10 lg:grid-cols-2">
        <div>
          <span className="rounded-full bg-[var(--mint-mist)] px-4 py-2 text-sm font-semibold text-[var(--main-color)]">
            New Collection 2026
          </span>

          <h1 className="mt-6 text-5xl font-extrabold leading-tight">
            Shop the Future,
            <span className="block text-[var(--main-color)]">
              Delivered Today
            </span>
          </h1>

          <p className="mt-6 max-w-lg text-lg opacity-70">
            Discover premium electronics, fashion, and lifestyle products with
            fast delivery and unbeatable prices.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <NavLink
              to="/shop"
              className="rounded-xl bg-[var(--main-color)] px-6 py-3 font-semibold text-white transition hover:opacity-90"
            >
              Shop Now
            </NavLink>

            <button
              onClick={() =>
                document.getElementById("categories")?.scrollIntoView({
                  behavior: "smooth",
                })
              }
              className="flex items-center gap-2 rounded-xl border border-[var(--nav-border)] px-6 py-3 font-semibold"
            >
              Browse Categories
              <ArrowRight size={18} />
            </button>
          </div>
        </div>

        {/* Hero Image */}
        <div className="flex justify-center">
          <img
            src="https://images.unsplash.com/photo-1523275335684-37898b6baf30"
            alt="Products"
            className="w-full max-w-lg rounded-3xl shadow-2xl"
          />
        </div>
      </div>
    </section>
  );
}

export default Hero;
