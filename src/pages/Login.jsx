import { useContext, useState } from "react";
import { useLocation, useNavigate, Link } from "react-router-dom";
import { Mail, Lock, ShoppingBag, LogIn } from "lucide-react";
import { AuthContext } from "../context/AuthContext";

function Login() {
  const { login } = useContext(AuthContext);

  const navigate = useNavigate();
  const location = useLocation();

  // Save the page user wanted to visit
  const from = location.state?.from;
  const redirectPath = from?.pathname
    ? `${from.pathname}${from.search || ""}${from.hash || ""}`
    : "/";

  // Form states
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  // Handle Login
  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setLoading(true);

    try {
      const result = await login(email, password);

      if (result.success) {
        navigate(redirectPath, { replace: true });
      } else {
        setError(
          result.message || "Invalid email or password"
        );
      }
    } catch (err) {
      console.error(err);
      setError("Login failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="flex min-h-[80vh] items-center justify-center bg-[var(--page-bg)] px-4 py-12 text-[var(--page-text)]">
      <div className="grid w-full max-w-5xl overflow-hidden rounded-3xl border border-[var(--nav-border)] bg-[var(--nav-bg)] shadow-xl md:grid-cols-2">

        {/* Left Side */}
        <div className="flex flex-col justify-center bg-gradient-to-br from-[#123C35] to-[#187A63] p-8 text-white sm:p-12">
          <div className="mb-10 flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/15">
              <ShoppingBag size={26} />
            </div>

            <h2 className="text-2xl font-extrabold">
              Nexora Store
            </h2>
          </div>

          <h1 className="text-3xl font-extrabold leading-tight sm:text-4xl">
            Welcome Back!
          </h1>

          <p className="mt-5 max-w-md leading-relaxed text-white/80">
            Sign in to your account and enjoy a seamless
            shopping experience.
          </p>

          <div className="mt-8 space-y-4">
            <p className="flex items-center gap-3">
              <span className="text-[#D6A85C]">✓</span>
              Explore premium products
            </p>

            <p className="flex items-center gap-3">
              <span className="text-[#D6A85C]">✓</span>
              Manage your orders
            </p>

            <p className="flex items-center gap-3">
              <span className="text-[#D6A85C]">✓</span>
              Save your favorite products
            </p>
          </div>
        </div>

        {/* Right Side */}
        <div className="p-8 sm:p-12">
          <div className="mb-8 text-center">
            <h2 className="text-3xl font-extrabold text-[var(--nav-text)]">
              Sign In
            </h2>

            <p className="mt-2 text-sm opacity-70">
              Enter your credentials to access your account.
            </p>
          </div>

          {/* Error Message */}
          {error && (
            <div
              role="alert"
              className="mb-5 rounded-xl border border-red-300 bg-red-50 p-4 text-sm text-red-600"
            >
              {error}
            </div>
          )}

          {/* Login Form */}
          <form onSubmit={handleSubmit} className="space-y-5">

            {/* Email */}
            <div>
              <label
                htmlFor="login-email"
                className="mb-2 block text-sm font-semibold"
              >
                Email Address
              </label>

              <div className="relative">
                <Mail
                  size={18}
                  className="absolute left-4 top-1/2 -translate-y-1/2 opacity-50"
                />

                <input
                  id="login-email"
                  type="email"
                  required
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  className="w-full rounded-xl border border-[var(--nav-border)] bg-[var(--page-bg)] py-3 pl-12 pr-4 text-[var(--page-text)] outline-none transition focus:border-[var(--main-color)] focus:ring-2 focus:ring-[var(--main-color)]/20"
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label
                htmlFor="login-password"
                className="mb-2 block text-sm font-semibold"
              >
                Password
              </label>

              <div className="relative">
                <Lock
                  size={18}
                  className="absolute left-4 top-1/2 -translate-y-1/2 opacity-50"
                />

                <input
                  id="login-password"
                  type="password"
                  required
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  className="w-full rounded-xl border border-[var(--nav-border)] bg-[var(--page-bg)] py-3 pl-12 pr-4 text-[var(--page-text)] outline-none transition focus:border-[var(--main-color)] focus:ring-2 focus:ring-[var(--main-color)]/20"
                />
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-[var(--main-color)] px-6 py-3 font-semibold text-white transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-60"
            >
              <LogIn size={18} />

              {loading ? "Signing In..." : "Sign In"}
            </button>
          </form>

          <div className="mt-8 text-center">
            <Link
              to="/shop"
              className="text-sm font-semibold text-[var(--main-color)] hover:underline"
            >
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Login;