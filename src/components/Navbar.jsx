import { useState } from "react";
import { NavLink } from "react-router-dom";
import {
  Menu,
  Heart,
  ShoppingCart,
  User,
  Moon,
  Sun,
  Search,
  X,
} from "lucide-react";
import { useTheme } from "../context/ThemeContext";

function Navbar() {
  const [showSearch, setShowSearch] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const { darkMode, setDarkMode } = useTheme();

  const links = [
    { name: "Home", path: "/" },
    { name: "Shop", path: "/shop" },
    { name: "My Orders", path: "/orders" },
    { name: "Wishlist", path: "/wishlist" },
  ];

  const iconClass =
    "rounded-full border border-slate-200 p-2 text-slate-600 shadow-sm transition-all hover:bg-white hover:text-[var(--main-color)] dark:border-slate-800 dark:bg-slate-900/80 dark:text-slate-300 dark:hover:bg-slate-800";

  const navLinkClass = ({ isActive }) =>
    `rounded-full px-4 py-2 text-sm font-medium transition-all duration-300 ${
      isActive
        ? "bg-[var(--main-color)] text-white shadow-sm"
        : "text-[var(--nav-text)] hover:bg-[var(--mint-mist)] hover:text-[var(--main-color)]"
    }`;

  return (
    <nav className="sticky top-0 z-50 border-b border-[var(--nav-border)] bg-[var(--nav-bg)] backdrop-blur">
      <div className="relative mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
        {/* Left Side */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => {
              setMenuOpen((prev) => !prev);
              setShowSearch(false);
            }}
            className={`${iconClass} md:hidden`}
          >
            <Menu size={18} />
          </button>

          <NavLink
            to="/"
            className="text-2xl font-extrabold text-[var(--main-color)]"
          >
            Nexora
          </NavLink>
        </div>

        {/* Desktop Links */}
        <div className="hidden items-center gap-2 rounded-full border border-slate-200 bg-slate-50/80 p-1.5 shadow-sm dark:border-slate-800 dark:bg-slate-900/80 md:flex">
          {links.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              end={link.path === "/"}
              className={navLinkClass}
            >
              {link.name}
            </NavLink>
          ))}
        </div>

        {/* Actions */}
        <div className="flex items-center gap-3">
          {showSearch ? (
            <div className="relative">
              <input
                type="text"
                autoFocus
                placeholder="Search products..."
                className="
                  w-64 rounded-full
                  border border-slate-200
                  px-4 py-2 pr-10
                  outline-none
                  focus:border-[var(--main-color)]
                  dark:border-slate-800
                  dark:bg-slate-900
                "
              />

              <button
                type="button"
                onClick={() => setShowSearch(false)}
                className="
                  absolute right-3 top-1/2
                  -translate-y-1/2
                  text-slate-500
                  hover:text-red-500
                "
              >
                <X size={16} />
              </button>
            </div>
          ) : (
            <button
              className={iconClass}
              onClick={() => {
                setShowSearch(true);
                setMenuOpen(false);
              }}
            >
              <Search size={18} />
            </button>
          )}

          <button
            className={iconClass}
            onClick={() => setDarkMode((prev) => !prev)}
          >
            {darkMode ? <Sun size={18} /> : <Moon size={18} />}
          </button>

          <button className={`relative ${iconClass}`}>
            <Heart size={18} />

            <span className="absolute -right-2 -top-2 flex h-5 w-5 items-center justify-center rounded-full bg-[var(--main-color)] text-xs font-semibold text-white">
              0
            </span>
          </button>

          <button className={`relative ${iconClass}`}>
            <ShoppingCart size={18} />

            <span className="absolute -right-2 -top-2 flex h-5 w-5 items-center justify-center rounded-full bg-[var(--main-color)] text-xs font-semibold text-white">
              0
            </span>
          </button>

          <button className={iconClass}>
            <User size={18} />
          </button>
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="absolute left-0 top-full z-50 w-full border-t border-[var(--nav-border)] bg-[var(--nav-bg)] shadow-lg md:hidden">
            <div className="flex flex-col p-4">
              {links.map((link) => (
                <NavLink
                  key={link.path}
                  to={link.path}
                  end={link.path === "/"}
                  onClick={() => setMenuOpen(false)}
                  className={({ isActive }) =>
                    `rounded-xl px-4 py-3 transition ${
                      isActive
                        ? "bg-[var(--main-color)] text-white"
                        : "text-[var(--nav-text)]"
                    }`
                  }
                >
                  {link.name}
                </NavLink>
              ))}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}

export default Navbar;