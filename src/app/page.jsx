
import Link from "next/link";
import { Button, Card, Chip } from "@heroui/react";

const features = [
  {
    icon: "✦",
    number: "01",
    title: "Premium Quality",
    description: "High-quality materials and carefully crafted footwear.",
  },
  {
    icon: "⚡",
    number: "02",
    title: "Easy Ordering",
    description: "Order your favourite shoes with just one click.",
  },
  {
    icon: "✓",
    number: "03",
    title: "Stylish Comfort",
    description: "Modern sneaker design made for everyday comfort.",
  },
];

function ShoeArt() {
  return (
    <svg
      viewBox="0 0 320 240"
      className="h-full w-full drop-shadow-2xl"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Purple premium sneaker"
    >
      <defs>
        <linearGradient id="homeShoe" x1="40" y1="50" x2="270" y2="210">
          <stop stopColor="#C4B5FD" />
          <stop offset="0.5" stopColor="#8B5CF6" />
          <stop offset="1" stopColor="#4C1D95" />
        </linearGradient>
      </defs>

      <ellipse cx="160" cy="210" rx="125" ry="13" fill="#8B5CF6" opacity=".2" />

      <path
        d="M35 151C60 142 78 111 91 75L120 83C133 111 157 126 191 137L258 157C277 164 292 177 290 191C288 204 274 211 253 211H57C35 211 22 197 27 179C29 168 31 158 35 151Z"
        fill="url(#homeShoe)"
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
    </svg>
  );
}

export default function HomePage() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#080B18] text-white">
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -left-40 -top-40 h-96 w-96 rounded-full bg-violet-700/20 blur-[120px]" />
        <div className="absolute right-0 top-40 h-96 w-96 rounded-full bg-blue-600/10 blur-[120px]" />
      </div>

      <header className="relative z-10 border-b border-white/10">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 lg:px-10">
          <Link href="/" className="flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-600 text-xl font-bold">
              P
            </div>
            <span className="text-xl font-bold">
              PREMIUM<span className="text-violet-400">SHOES</span>
            </span>
          </Link>

          <div className="hidden items-center gap-8 text-sm text-gray-400 md:flex">
            <Link href="/" className="transition hover:text-white">Home</Link>
            <Link href="/product" className="transition hover:text-white">Products</Link>
            <a href="#about" className="transition hover:text-white">About</a>
          </div>

          <Link href="/product">
            <Button color="primary" radius="full" className="bg-violet-600 font-semibold text-white">
              Shop Now
            </Button>
          </Link>
        </nav>
      </header>

      <section className="relative z-10 mx-auto grid max-w-7xl items-center gap-12 px-6 py-20 md:grid-cols-2 md:py-28 lg:px-10">
        <div>
          <Chip variant="flat" className="mb-6 border border-violet-500/20 bg-violet-500/10 text-violet-300">
            ✨ Premium Footwear Collection
          </Chip>

          <h1 className="max-w-xl text-5xl font-extrabold leading-tight tracking-tight sm:text-6xl lg:text-7xl">
            Step Into
            <span className="block bg-gradient-to-r from-violet-400 to-blue-400 bg-clip-text text-transparent">
              Your Style.
            </span>
          </h1>

          <p className="mt-7 max-w-lg text-base leading-8 text-gray-400 md:text-lg">
            Discover premium sneakers designed for everyday comfort.
            Enjoy modern style, quality and a simple shopping experience.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <Link href="/product">
              <Button color="primary" radius="full" size="lg" className="bg-violet-600 px-8 font-semibold text-white">
                Explore Shoes →
              </Button>
            </Link>

            <a href="#about" className="rounded-full border border-white/15 px-7 py-3 text-sm font-semibold text-gray-300 transition hover:border-violet-400 hover:text-white">
              Learn More
            </a>
          </div>

          <div className="mt-14 grid max-w-md grid-cols-3 gap-5 border-t border-white/10 pt-7">
            <div>
              <h3 className="text-2xl font-bold">100%</h3>
              <p className="mt-1 text-xs text-gray-500">Quality Focus</p>
            </div>
            <div>
              <h3 className="text-2xl font-bold">৳500</h3>
              <p className="mt-1 text-xs text-gray-500">Product Price</p>
            </div>
            <div>
              <h3 className="text-2xl font-bold">Easy</h3>
              <p className="mt-1 text-xs text-gray-500">Ordering</p>
            </div>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-lg">
          <div className="absolute inset-10 rounded-full bg-violet-600/20 blur-[90px]" />

          <Card className="relative overflow-hidden border border-white/10 bg-white/[0.04] p-5 shadow-2xl backdrop-blur-xl">
            <div className="flex items-center justify-between">
              <Chip variant="flat" className="bg-violet-500/15 text-violet-300">
                Featured Product
              </Chip>
              <span className="text-xs text-gray-500">PREMIUM COLLECTION</span>
            </div>

            <div className="my-5 flex aspect-square items-center justify-center rounded-3xl bg-gradient-to-br from-[#211744] via-[#17152F] to-[#10182D] p-6">
              <ShoeArt />
            </div>

            <div className="flex items-center justify-between gap-4">
              <div>
                <h2 className="text-xl font-bold">Premium Sneakers</h2>
                <p className="mt-1 text-sm text-gray-400">Stylish everyday footwear</p>
              </div>
              <p className="text-2xl font-bold text-violet-300">৳500</p>
            </div>

            <Link href="/product" className="mt-6 block">
              <Button color="primary" radius="lg" size="lg" className="w-full bg-violet-600 font-semibold text-white">
                View Shoes →
              </Button>
            </Link>
          </Card>
        </div>
      </section>

      <section id="about" className="relative z-10 border-t border-white/10 bg-white/[0.02] px-6 py-20 lg:px-10">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-14 max-w-2xl text-center">
            <p className="mb-3 text-sm font-bold uppercase tracking-[0.25em] text-violet-400">
              Why Choose Us
            </p>
            <h2 className="text-3xl font-extrabold sm:text-4xl">Walk With Confidence.</h2>
            <p className="mt-4 leading-7 text-gray-400">
              Quality, comfort and style come together in our footwear collection.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {features.map((feature) => (
              <Card key={feature.number} className="border border-white/10 bg-white/[0.04] p-7 transition duration-300 hover:-translate-y-1 hover:border-violet-500/40">
                <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl bg-violet-500/15 text-2xl text-violet-300">
                  {feature.icon}
                </div>
                <p className="mb-2 text-xs font-bold tracking-widest text-violet-400">{feature.number}</p>
                <h3 className="text-xl font-bold">{feature.title}</h3>
                <p className="mt-3 text-sm leading-7 text-gray-400">{feature.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="relative z-10 px-6 py-20 lg:px-10">
        <div className="mx-auto max-w-5xl rounded-3xl border border-violet-500/20 bg-gradient-to-r from-[#211744] to-[#151B38] px-7 py-14 text-center sm:px-12">
          <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-violet-300">Ready to Shop?</p>
          <h2 className="text-3xl font-extrabold sm:text-4xl">Find Your Perfect Pair.</h2>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-gray-400">
            Explore our premium sneakers and place your order in just a few simple steps.
          </p>
          <Link href="/product" className="mt-8 inline-block">
            <Button color="primary" radius="full" size="lg" className="bg-violet-600 px-9 font-semibold text-white">
              Order Now →
            </Button>
          </Link>
        </div>
      </section>

      <footer className="relative z-10 border-t border-white/10 px-6 py-8 lg:px-10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 sm:flex-row">
          <Link href="/" className="text-lg font-bold">
            PREMIUM<span className="text-violet-400">SHOES</span>
          </Link>
          <p className="text-center text-xs text-gray-500">
            © 2026 Premium Shoes. All rights reserved.
          </p>
          <Link href="/product" className="text-sm text-violet-300 hover:text-white">
            Shop Shoes →
          </Link>
        </div>
      </footer>
    </main>
  );
}
