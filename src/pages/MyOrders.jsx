import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ChevronRight, Package, ShoppingBag } from "lucide-react";
import { getMyOrders } from "../api/orders.api";

function MyOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await getMyOrders();

        console.log("Orders:", response.data);

        const data = response.data;

        const ordersList = Array.isArray(data)
          ? data
          : data.orders || data.data || [];

        setOrders(Array.isArray(ordersList) ? ordersList : []);
      } catch (error) {
        console.error(error);

        setError(
          error.response?.data?.message ||
            "Failed to load your orders."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, []);

  return (
    <section className="min-h-screen bg-[var(--page-bg)] px-4 py-12 text-[var(--page-text)]">
      <div className="mx-auto max-w-5xl">

        {/* Page Title */}
        <div className="mb-10">
          <h1 className="text-3xl font-extrabold">
            My Orders
          </h1>

          <p className="mt-2 text-sm opacity-70">
            Track and manage your recent orders.
          </p>
        </div>

        {/* Loading */}
        {loading && (
          <div className="py-16 text-center">
            Loading orders...
          </div>
        )}

        {/* Error */}
        {!loading && error && (
          <div className="rounded-xl border border-red-300 bg-red-50 p-5 text-red-600">
            {error}
          </div>
        )}

        {/* Empty Orders */}
        {!loading && !error && orders.length === 0 && (
          <div className="rounded-2xl border border-[var(--nav-border)] bg-[var(--nav-bg)] p-12 text-center">
            <Package
              size={45}
              className="mx-auto mb-4 text-[var(--main-color)]"
            />

            <h2 className="text-xl font-bold">
              No Orders Yet
            </h2>

            <p className="mt-3 opacity-70">
              You haven't placed any orders yet.
            </p>

            <Link
              to="/shop"
              className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[var(--main-color)] px-6 py-3 font-semibold text-white transition hover:opacity-90"
            >
              <ShoppingBag size={18} />
              Start Shopping
            </Link>
          </div>
        )}

        {/* Orders List */}
        {!loading && !error && orders.length > 0 && (
          <div className="space-y-4">
            {orders.map((order) => (
              <Link
                key={order._id}
                to={`/orders/${order._id}`}
                className="flex flex-col gap-4 rounded-2xl border border-[var(--nav-border)] bg-[var(--nav-bg)] p-6 shadow-sm transition hover:-translate-y-1 hover:border-[var(--main-color)] hover:shadow-md sm:flex-row sm:items-center sm:justify-between"
              >
                {/* Order Information */}
                <div>
                  <div className="flex flex-wrap items-center gap-3">
                    <h3 className="font-bold">
                      #{order._id?.slice(-8).toUpperCase()}
                    </h3>

                    <span className="rounded-full bg-[var(--mint-mist)] px-3 py-1 text-xs font-semibold capitalize text-[var(--main-color)]">
                      {order.status || "Pending"}
                    </span>
                  </div>

                  <p className="mt-2 text-sm opacity-70">
                    {order.createdAt
                      ? new Date(order.createdAt).toLocaleDateString(
                          "en-GB",
                          {
                            day: "numeric",
                            month: "short",
                            year: "numeric",
                          }
                        )
                      : "Date unavailable"}
                  </p>

                  <p className="mt-1 text-sm opacity-60">
                    {order.items?.length ?? order.orderItems?.length ?? 0} item(s)
                  </p>
                </div>

                {/* Price */}
                <div className="flex items-center gap-4">
                  <p className="text-xl font-extrabold text-[var(--main-color)]">
                    EGP{" "}
                    {Number(
                      order.totalPrice ?? order.totalAmount ?? 0
                    ).toLocaleString("en-US", {
                      minimumFractionDigits: 2,
                      maximumFractionDigits: 2,
                    })}
                  </p>

                  <ChevronRight size={20} />
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

export default MyOrders;