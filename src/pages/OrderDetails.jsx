import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  Package,
  MapPin,
  CalendarDays,
  Truck,
  ShoppingBag,
} from "lucide-react";

import { getOrderById } from "../api/orders.api";

function OrderDetails() {
  const { id } = useParams();

  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    const loadOrder = async () => {
      try {
        setLoading(true);
        setError("");
        setOrder(null);

        const response = await getOrderById(id);

        const data = response.data;

        const orderData =
          data?.order ??
          data?.data?.order ??
          data?.data ??
          data;

        if (active) {
          setOrder(orderData);
        }
      } catch (err) {
        console.error(err);

        if (active) {
          setError(
            err.response?.data?.message ||
              "Failed to load order details."
          );
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };

    loadOrder();

    return () => {
      active = false;
    };
  }, [id]);

  const formatPrice = (price) => {
    return `EGP ${Number(price ?? 0).toLocaleString("en-US", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })}`;
  };

  if (loading) {
    return (
      <div className="py-20 text-center text-[var(--page-text)]">
        Loading order details...
      </div>
    );
  }

  if (error || !order) {
    return (
      <div className="mx-auto max-w-4xl px-6 py-20 text-center">
        <p className="mb-5 text-red-500">
          {error || "Order not found"}
        </p>

        <Link
          to="/orders"
          className="text-[var(--main-color)] hover:underline"
        >
          Back to My Orders
        </Link>
      </div>
    );
  }

  const items = order.items ?? order.orderItems ?? [];
  const address = order.shippingAddress ?? {};

  return (
    <section className="min-h-screen bg-[var(--page-bg)] px-4 py-12 text-[var(--page-text)]">
      <div className="mx-auto max-w-6xl">

        {/* Back Button */}
        <Link
          to="/orders"
          className="mb-8 inline-flex items-center gap-2 font-semibold text-[var(--main-color)] transition hover:opacity-70"
        >
          <ArrowLeft size={18} />
          Back to My Orders
        </Link>

        {/* Header */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-extrabold">
              Order Details
            </h1>

            <p className="mt-2 text-sm opacity-70">
              Order #{String(order._id ?? id).slice(-8).toUpperCase()}
            </p>
          </div>

          <span className="rounded-full bg-[var(--mint-mist)] px-5 py-2 text-sm font-bold capitalize text-[var(--main-color)]">
            {order.status || "Pending"}
          </span>
        </div>

        {/* Order Information */}
        <div className="mb-8 grid gap-4 md:grid-cols-3">

          <div className="rounded-2xl border border-[var(--nav-border)] bg-[var(--nav-bg)] p-5">
            <CalendarDays
              size={24}
              className="mb-3 text-[var(--main-color)]"
            />

            <h3 className="font-bold">
              Order Date
            </h3>

            <p className="mt-2 text-sm opacity-70">
              {order.createdAt
                ? new Date(order.createdAt).toLocaleDateString()
                : "Not available"}
            </p>
          </div>

          <div className="rounded-2xl border border-[var(--nav-border)] bg-[var(--nav-bg)] p-5">
            <Truck
              size={24}
              className="mb-3 text-[var(--main-color)]"
            />

            <h3 className="font-bold">
              Order Status
            </h3>

            <p className="mt-2 text-sm capitalize opacity-70">
              {order.status || "Pending"}
            </p>
          </div>

          <div className="rounded-2xl border border-[var(--nav-border)] bg-[var(--nav-bg)] p-5">
            <Package
              size={24}
              className="mb-3 text-[var(--main-color)]"
            />

            <h3 className="font-bold">
              Total Items
            </h3>

            <p className="mt-2 text-sm opacity-70">
              {items.reduce(
                (total, item) =>
                  total + Number(item.quantity ?? item.qty ?? 1),
                0
              )}{" "}
              items
            </p>
          </div>
        </div>

        {/* Main Content */}
        <div className="grid gap-8 lg:grid-cols-3">

          {/* Products */}
          <div className="lg:col-span-2">
            <div className="rounded-2xl border border-[var(--nav-border)] bg-[var(--nav-bg)] p-6">

              <div className="mb-6 flex items-center gap-3">
                <ShoppingBag
                  size={24}
                  className="text-[var(--main-color)]"
                />

                <h2 className="text-xl font-bold">
                  Ordered Products
                </h2>
              </div>

              <div className="space-y-5">
                {items.length === 0 && (
                  <p className="text-sm opacity-70">
                    No product details available.
                  </p>
                )}

                {items.map((item, index) => {
                  const product = item.product ?? {};
                  const image =
                    item.image?.url ??
                    item.image ??
                    product.images?.[0]?.url ??
                    "";

                  return (
                    <div
                      key={item._id ?? product._id ?? index}
                      className="flex items-center gap-4 border-b border-[var(--nav-border)] pb-5 last:border-0 last:pb-0"
                    >
                      {/* Product Image */}
                      <div className="flex h-24 w-24 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-[var(--mint-mist)]">
                        {image ? (
                          <img
                            src={image}
                            alt={item.name ?? product.name ?? "Product"}
                            className="h-full w-full object-cover"
                          />
                        ) : (
                          <Package
                            size={28}
                            className="text-[var(--main-color)]"
                          />
                        )}
                      </div>

                      {/* Product Details */}
                      <div className="min-w-0 flex-1">
                        <h3 className="font-bold">
                          {item.name ??
                            product.name ??
                            "Product"}
                        </h3>

                        <p className="mt-2 text-sm opacity-70">
                          Quantity: {item.quantity ?? item.qty ?? 1}
                        </p>

                        <p className="mt-2 font-bold text-[var(--main-color)]">
                          {formatPrice(item.price)}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Side */}
          <div className="space-y-6">

            {/* Shipping Address */}
            <div className="rounded-2xl border border-[var(--nav-border)] bg-[var(--nav-bg)] p-6">
              <div className="mb-5 flex items-center gap-2">
                <MapPin
                  size={22}
                  className="text-[var(--main-color)]"
                />

                <h2 className="text-lg font-bold">
                  Shipping Address
                </h2>
              </div>

              <div className="space-y-2 text-sm opacity-80">
                <p className="font-semibold">
                  {address.fullName || "Customer"}
                </p>

                <p>{address.phone || ""}</p>

                <p>{address.street || address.address || ""}</p>

                <p>{address.city || ""}</p>

                <p>{address.country || ""}</p>
              </div>
            </div>

            {/* Order Summary */}
            <div className="rounded-2xl border border-[var(--nav-border)] bg-[var(--nav-bg)] p-6">
              <h2 className="mb-6 text-xl font-bold">
                Order Summary
              </h2>

              <div className="space-y-4">
                <div className="flex justify-between text-sm">
                  <span className="opacity-70">
                    Order Total
                  </span>

                  <span className="font-semibold">
                    {formatPrice(
                      order.totalPrice ?? order.totalAmount
                    )}
                  </span>
                </div>

                <div className="border-t border-[var(--nav-border)] pt-4">
                  <div className="flex justify-between">
                    <span className="font-bold">
                      Total
                    </span>

                    <span className="text-xl font-extrabold text-[var(--main-color)]">
                      {formatPrice(
                        order.totalPrice ?? order.totalAmount
                      )}
                    </span>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}

export default OrderDetails;