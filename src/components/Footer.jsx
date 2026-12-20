import { NavLink } from "react-router-dom";
import { Globe, Mail, Phone } from "lucide-react";

function Footer() {
  const links = [
    { name: "Home", path: "/" },
    { name: "Shop", path: "/shop" },
    { name: "My Orders", path: "/orders" },
    { name: "Wishlist", path: "/wishlist" },
  ];

  const iconClass =
    "rounded-full p-2 transition hover:bg-[var(--mint-mist)] hover:text-[var(--main-color)]";

  return (
    <footer className="mt-20 border-t border-[var(--nav-border)] bg-[var(--nav-bg)]">
      <div className="container mx-auto px-6 py-12">
        <div className="grid gap-8 md:grid-cols-3">
          {/* Logo & Description */}
          <div>
            <h2 className="text-3xl font-extrabold text-[var(--main-color)]">
              <NavLink to="/">Nexora</NavLink>
            </h2>

            <p className="mt-3 max-w-sm text-sm text-[var(--nav-text)] opacity-70">
              Shop the future, delivered today. Premium products at the best
              prices with fast delivery across Egypt.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-4 text-lg font-bold text-[var(--nav-text)]">
              Quick Links
            </h3>

            <div className="flex flex-col gap-2">
              {links.map((link) => (
                <NavLink
                  key={link.path}
                  to={link.path}
                  end={link.path === "/"}
                  className="text-[var(--nav-text)] transition hover:text-[var(--main-color)]"
                >
                  {link.name}
                </NavLink>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <h3 className="mb-4 text-lg font-bold text-[var(--nav-text)]">
              Contact Us
            </h3>

            <div className="flex gap-3">
              <button className={iconClass}>
                <Globe size={18} />
              </button>

              <button className={iconClass}>
                <Mail size={18} />
              </button>

              <button className={iconClass}>
                <Phone size={18} />
              </button>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-10 border-t border-[var(--nav-border)] pt-5 text-center text-sm text-[var(--nav-text)] opacity-60">
          © 2026 Nexora Store. All rights reserved.
        </div>
      </div>
    </footer>
  );
}

export default Footer;