
"use client";

import { useState, useRef, useSyncExternalStore } from "react";
import { Button, Card, Chip } from "@heroui/react";

const PRODUCT_ID = "product-1";
const STORAGE_KEY = `order-intent-${PRODUCT_ID}`;

// Storage subscription
function subscribe(callback) {
  window.addEventListener("storage", callback);
  window.addEventListener("order-storage-update", callback);

  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener("order-storage-update", callback);
  };
}

function getSnapshot() {
  return localStorage.getItem(STORAGE_KEY);
}

function getServerSnapshot() {
  return null;
}

function saveIntent(intent) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(intent));
  window.dispatchEvent(new Event("order-storage-update"));
}

export default function ProductPage() {
  const savedData = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot
  );

  const savedIntent = (() => {
    try {
      return savedData ? JSON.parse(savedData) : null;
    } catch {
      return null;
    }
  })();

  const initialOrder =
    savedIntent?.status === "completed"
      ? savedIntent.order
      : null;

  const [loading, setLoading] = useState(false);

  const [completed, setCompleted] = useState(
    () => initialOrder !== null
  );

  const [order, setOrder] = useState(initialOrder);
  const [message, setMessage] = useState("");

  const orderLock = useRef(false);

  // Place order
  const handleOrder = async () => {
    if (orderLock.current || completed) return;

    orderLock.current = true;
    setLoading(true);
    setMessage("");

    try {
      let orderIntent;

      const saved = localStorage.getItem(STORAGE_KEY);

      if (saved) {
        orderIntent = JSON.parse(saved);
      } else {
        orderIntent = {
          idempotencyKey: crypto.randomUUID(),
          status: "pending",
        };

        saveIntent(orderIntent);
      }

      if (orderIntent.status === "completed") {
        setOrder(orderIntent.order);
        setCompleted(true);
        setMessage("Your order has already been placed!");
        return;
      }

      const response = await fetch("/api/orders", {
        method: "POST",

        headers: {
          "Content-Type": "application/json",
        },

        body: JSON.stringify({
          productId: PRODUCT_ID,
          quantity: 1,
          idempotencyKey: orderIntent.idempotencyKey,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Order failed");
      }

      const completedIntent = {
        idempotencyKey: orderIntent.idempotencyKey,
        status: "completed",
        order: data.order,
      };

      saveIntent(completedIntent);

      setOrder(data.order);
      setCompleted(true);
      setMessage("Your order has been placed successfully!");

    } catch (error) {
      console.error("Order Error:", error);

      setMessage(
        "Something went wrong. Please try again."
      );

    } finally {
      setLoading(false);
      orderLock.current = false;
    }
  };

  // New order
  const handleNewOrder = () => {
    if (orderLock.current || !completed) return;

    localStorage.removeItem(STORAGE_KEY);

    window.dispatchEvent(
      new Event("order-storage-update")
    );

    setCompleted(false);
    setOrder(null);
    setMessage("");
  };

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#080B18] px-4 py-12 text-white sm:py-20">

      {/* Background effects */}
      <div className="pointer-events-none absolute -left-32 top-10 h-96 w-96 rounded-full bg-violet-600/20 blur-[120px]" />

      <div className="pointer-events-none absolute -right-32 bottom-10 h-96 w-96 rounded-full bg-blue-600/20 blur-[120px]" />

      <div className="relative mx-auto max-w-5xl">

        {/* Header */}
        <div className="mb-12 text-center">

          <Chip
            variant="bordered"
            className="mb-5 border-violet-400/30 text-violet-300"
          >
            PREMIUM COLLECTION 2026
          </Chip>

          <h1 className="text-3xl font-black tracking-tight sm:text-5xl">
            Style Meets{" "}
            <span className="bg-gradient-to-r from-violet-400 to-blue-400 bg-clip-text text-transparent">
              Comfort.
            </span>
          </h1>

          <p className="mx-auto mt-4 max-w-lg text-sm leading-7 text-slate-400 sm:text-base">
            Discover everyday luxury with our premium
            cotton collection. Designed for comfort,
            made for your lifestyle.
          </p>

        </div>

        {/* Main product section */}
        <div className="grid items-center gap-8 md:grid-cols-2">

          {/* Product image section */}
          <div className="relative">

            <div className="absolute inset-5 rounded-[40px] bg-violet-600/20 blur-3xl" />

            <Card className="relative overflow-hidden border border-white/10 bg-gradient-to-br from-[#171D35] to-[#101426] shadow-2xl">

              <div className="p-5 sm:p-8">

                <div className="flex items-center justify-between">

                  <Chip
                    color="secondary"
                    variant="flat"
                    size="sm"
                  >
                    BEST SELLER
                  </Chip>

                  <span className="text-xs font-medium text-slate-400">
                    PRODUCT #001
                  </span>

                </div>

                {/* T-shirt illustration */}
                <div className="flex min-h-[300px] items-center justify-center py-8">

                  <div className="relative flex h-64 w-64 items-center justify-center rounded-full bg-gradient-to-br from-violet-500/20 to-blue-500/10">

                    <div className="absolute h-52 w-52 rounded-full border border-white/10" />

                    <svg
                      viewBox="0 0 240 240"
                      className="relative h-56 w-56 drop-shadow-2xl"
                      fill="none"
                      aria-label="Purple premium T-shirt illustration"
                      role="img"
                    >

                      <path
                        d="M76 42 L42 58 L15 105 L53 126 L70 99 L70 205 L170 205 L170 99 L187 126 L225 105 L198 58 L164 42 C153 58 143 65 120 65 C97 65 87 58 76 42Z"
                        fill="#8B5CF6"
                        stroke="#C4B5FD"
                        strokeWidth="3"
                        strokeLinejoin="round"
                      />

                      <path
                        d="M96 44 C101 65 139 65 144 44"
                        stroke="#DDD6FE"
                        strokeWidth="5"
                        strokeLinecap="round"
                      />

                      <path
                        d="M82 91 L82 190 M158 91 L158 190"
                        stroke="#A78BFA"
                        strokeWidth="2"
                        opacity="0.5"
                      />

                    </svg>

                  </div>

                </div>

                <div className="text-center">

                  <p className="text-xs font-semibold uppercase tracking-[0.3em] text-violet-300">
                    Essential Wear
                  </p>

                  <h2 className="mt-2 text-2xl font-bold">
                    Premium T-Shirt
                  </h2>

                  <p className="mt-2 text-sm text-slate-400">
                    Soft cotton · Modern fit · Everyday comfort
                  </p>

                </div>

              </div>

            </Card>

          </div>

          {/* Product details */}
          <div>

            <Card className="border border-white/10 bg-[#11172B]/90 shadow-2xl">

              <div className="flex flex-col gap-6 p-6 sm:p-8">

                <div>

                  <div className="flex items-center justify-between">

                    <p className="text-sm font-medium text-slate-400">
                      YOUR SELECTION
                    </p>

                    <Chip
                      color="success"
                      variant="flat"
                      size="sm"
                    >
                      In Stock
                    </Chip>

                  </div>

                  <h2 className="mt-3 text-2xl font-bold">
                    Premium T-Shirt
                  </h2>

                  <p className="mt-2 text-sm leading-6 text-slate-400">
                    High quality premium cotton T-shirt.
                    A perfect choice for your everyday style.
                  </p>

                </div>

                <div className="h-px w-full bg-white/10" />

                {/* Price */}
                <div className="flex items-end justify-between">

                  <div>

                    <p className="text-xs text-slate-400">
                      TOTAL PRICE
                    </p>

                    <div className="mt-1 text-4xl font-black tracking-tight">
                      ৳500
                    </div>

                  </div>

                  <span className="pb-1 text-xs text-slate-400">
                    Quantity: 1
                  </span>

                </div>

                <div className="h-px w-full bg-white/10" />

                {/* Features */}
                <div className="space-y-3">

                  <div className="flex items-center gap-3 text-sm text-slate-300">
                    <span className="text-violet-400">✦</span>
                    Premium cotton fabric
                  </div>

                  <div className="flex items-center gap-3 text-sm text-slate-300">
                    <span className="text-violet-400">✦</span>
                    Comfortable everyday fit
                  </div>

                  <div className="flex items-center gap-3 text-sm text-slate-300">
                    <span className="text-violet-400">✦</span>
                    Quality checked product
                  </div>

                </div>

                {/* Order button */}
                <Button
                  color="secondary"
                  size="lg"
                  radius="lg"
                  className="h-14 w-full bg-gradient-to-r from-violet-600 to-indigo-600 text-base font-bold shadow-lg shadow-violet-900/30"
                  isLoading={loading}
                  isDisabled={loading || completed}
                  onPress={handleOrder}
                >
                  {loading
                    ? "Processing Your Order..."
                    : completed
                    ? "✓ Order Completed"
                    : "Place Your Order →"}
                </Button>

                {message && (
                  <p className="text-center text-sm text-slate-300">
                    {message}
                  </p>
                )}

                <p className="text-center text-xs text-slate-500">
                  Secure order processing · Duplicate protection
                </p>

              </div>

            </Card>

            {/* Order confirmation */}
            {completed && order && (

              <Card className="mt-5 border border-emerald-500/30 bg-emerald-950/30">

                <div className="flex flex-col gap-4 p-5">

                  <div className="flex items-center gap-3">

                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-500/20 text-xl text-emerald-400">
                      ✓
                    </div>

                    <div>

                      <h3 className="font-bold text-emerald-300">
                        Order Confirmed!
                      </h3>

                      <p className="text-xs text-slate-400">
                        Your order was successfully placed.
                      </p>

                    </div>

                  </div>

                  <div className="h-px w-full bg-white/10" />

                  <div className="space-y-3 text-sm">

                    <div className="flex justify-between gap-3">
                      <span className="text-slate-400">
                        Order ID
                      </span>

                      <span className="break-all text-right font-medium">
                        {order.id}
                      </span>
                    </div>

                    <div className="flex justify-between">
                      <span className="text-slate-400">
                        Product
                      </span>

                      <span>{order.productName}</span>
                    </div>

                    <div className="flex justify-between">
                      <span className="text-slate-400">
                        Quantity
                      </span>

                      <span>{order.quantity}</span>
                    </div>

                    <div className="flex justify-between font-bold text-emerald-300">
                      <span>Total</span>

                      <span>৳{order.totalPrice}</span>
                    </div>

                  </div>

                  <Button
                    variant="bordered"
                    color="success"
                    onPress={handleNewOrder}
                    isDisabled={loading}
                  >
                    Place Another Order
                  </Button>

                </div>

              </Card>

            )}

          </div>

        </div>

        {/* Footer */}
        <footer className="mt-14 text-center text-xs text-slate-500">
          © 2026 Premium Collection. All rights reserved.
        </footer>

      </div>

    </main>
  );
}
