
"use client";

import { useState, useRef, useSyncExternalStore } from "react";
import { Button, Card, Chip } from "@heroui/react";

const PRODUCT_ID = "product-1";
const STORAGE_KEY = `order-intent-${PRODUCT_ID}`;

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

function ShoeIllustration() {
  return (
    <svg
      viewBox="0 0 320 240"
      className="relative h-56 w-64 drop-shadow-2xl"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Premium purple sneaker illustration"
    >
      <defs>
        <linearGradient id="productShoe" x1="40" y1="50" x2="270" y2="210">
          <stop stopColor="#C4B5FD" />
          <stop offset="0.5" stopColor="#8B5CF6" />
          <stop offset="1" stopColor="#4C1D95" />
        </linearGradient>
      </defs>

      <path
        d="M35 151C60 142 78 111 91 75L120 83C133 111 157 126 191 137L258 157C277 164 292 177 290 191C288 204 274 211 253 211H57C35 211 22 197 27 179C29 168 31 158 35 151Z"
        fill="url(#productShoe)"
        stroke="#DDD6FE"
        strokeWidth="4"
        strokeLinejoin="round"
      />

      <path
        d="M91 75L120 83C133 111 157 126 191 137"
        stroke="#EDE9FE"
        strokeWidth="5"
      />

      <path
        d="M104 99L147 119M97 112L141 132M89 125L132 145"
        stroke="white"
        strokeWidth="5"
        strokeLinecap="round"
      />

      <path
        d="M30 179C90 188 180 188 290 191"
        stroke="#DDD6FE"
        strokeWidth="5"
      />

      <path
        d="M50 202H270"
        stroke="#F5F3FF"
        strokeWidth="5"
        strokeLinecap="round"
      />

      <path
        d="M175 150L208 160"
        stroke="#C4B5FD"
        strokeWidth="4"
        strokeLinecap="round"
      />
    </svg>
  );
}

export default function ProductPage() {
  const savedData = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot
  );

  let savedIntent = null;

  try {
    savedIntent = savedData ? JSON.parse(savedData) : null;
  } catch {
    savedIntent = null;
  }

  const completed = savedIntent?.status === "completed";
  const order = completed ? savedIntent.order : null;

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const orderLock = useRef(false);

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
      setMessage("Your order has been placed successfully!");
    } catch (error) {
      console.error("Order Error:", error);
      setMessage("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
      orderLock.current = false;
    }
  };

  const handleNewOrder = () => {
    if (orderLock.current || !completed) return;

    localStorage.removeItem(STORAGE_KEY);
    window.dispatchEvent(new Event("order-storage-update"));
    setMessage("");
  };

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#080B18] px-4 py-12 text-white sm:py-20">
      <div className="pointer-events-none absolute -left-32 top-10 h-96 w-96 rounded-full bg-violet-600/20 blur-[120px]" />
      <div className="pointer-events-none absolute -right-32 bottom-10 h-96 w-96 rounded-full bg-blue-600/20 blur-[120px]" />

      <div className="relative mx-auto max-w-5xl">
        <div className="mb-12 text-center">
          <Chip
            variant="bordered"
            className="mb-5 border-violet-400/30 text-violet-300"
          >
            PREMIUM FOOTWEAR COLLECTION 2026
          </Chip>

          <h1 className="text-3xl font-black tracking-tight sm:text-5xl">
            Step Into{" "}
            <span className="bg-gradient-to-r from-violet-400 to-blue-400 bg-clip-text text-transparent">
              Comfort.
            </span>
          </h1>

          <p className="mx-auto mt-4 max-w-lg text-sm leading-7 text-slate-400 sm:text-base">
            Discover premium sneakers with modern style, comfortable fit
            and durable design. Made for your everyday lifestyle.
          </p>
        </div>

        <div className="grid items-center gap-8 md:grid-cols-2">
          <div className="relative">
            <div className="absolute inset-5 rounded-[40px] bg-violet-600/20 blur-3xl" />

            <Card className="relative overflow-hidden border border-white/10 bg-gradient-to-br from-[#171D35] to-[#101426] shadow-2xl">
              <div className="p-5 sm:p-8">
                <div className="flex items-center justify-between">
                  <Chip color="secondary" variant="flat" size="sm">
                    BEST SELLER
                  </Chip>

                  <span className="text-xs font-medium text-slate-400">
                    PRODUCT #001
                  </span>
                </div>

                <div className="flex min-h-[300px] items-center justify-center py-8">
                  <div className="relative flex h-64 w-64 items-center justify-center rounded-full bg-gradient-to-br from-violet-500/20 to-blue-500/10">
                    <div className="absolute h-52 w-52 rounded-full border border-white/10" />
                    <ShoeIllustration />
                  </div>
                </div>

                <div className="text-center">
                  <p className="text-xs font-semibold uppercase tracking-[0.3em] text-violet-300">
                    Premium Footwear
                  </p>

                  <h2 className="mt-2 text-2xl font-bold">
                    Premium Sneakers
                  </h2>

                  <p className="mt-2 text-sm text-slate-400">
                    Stylish Design · Soft Fit · Everyday Comfort
                  </p>
                </div>
              </div>
            </Card>
          </div>

          <div>
            <Card className="border border-white/10 bg-[#11172B]/90 shadow-2xl">
              <div className="flex flex-col gap-6 p-6 sm:p-8">
                <div>
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-medium text-slate-400">
                      YOUR SELECTION
                    </p>

                    <Chip color="success" variant="flat" size="sm">
                      In Stock
                    </Chip>
                  </div>

                  <h2 className="mt-3 text-2xl font-bold">
                    Premium Sneakers
                  </h2>

                  <p className="mt-2 text-sm leading-6 text-slate-400">
                    High-quality premium sneakers with a stylish look,
                    comfortable fit and durable sole. Perfect for everyday use.
                  </p>
                </div>

                <div className="h-px w-full bg-white/10" />

                <div className="flex items-end justify-between">
                  <div>
                    <p className="text-xs text-slate-400">TOTAL PRICE</p>
                    <div className="mt-1 text-4xl font-black tracking-tight">
                      ৳500
                    </div>
                  </div>

                  <span className="pb-1 text-xs text-slate-400">
                    Quantity: 1
                  </span>
                </div>

                <div className="h-px w-full bg-white/10" />

                <div className="space-y-3">
                  <div className="flex items-center gap-3 text-sm text-slate-300">
                    <span className="text-violet-400">✦</span>
                    Premium quality material
                  </div>

                  <div className="flex items-center gap-3 text-sm text-slate-300">
                    <span className="text-violet-400">✦</span>
                    Comfortable everyday fit
                  </div>

                  <div className="flex items-center gap-3 text-sm text-slate-300">
                    <span className="text-violet-400">✦</span>
                    Durable and stylish design
                  </div>
                </div>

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
                      <span className="text-slate-400">Order ID</span>
                      <span className="break-all text-right font-medium">
                        {order.id}
                      </span>
                    </div>

                    <div className="flex justify-between">
                      <span className="text-slate-400">Product</span>
                      <span>{order.productName}</span>
                    </div>

                    <div className="flex justify-between">
                      <span className="text-slate-400">Quantity</span>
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

        <footer className="mt-14 text-center text-xs text-slate-500">
          © 2026 Premium Shoes. All rights reserved.
        </footer>
      </div>
    </main>
  );
}
