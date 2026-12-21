
import Link from "next/link";
import { Button, Card, Chip } from "@heroui/react";

const features = [
  {
    number: "01",
    title: "Premium Quality",
    description:
      "Carefully selected products with excellent quality and comfortable design.",
    icon: "✦",
  },
  {
    number: "02",
    title: "Easy Ordering",
    description:
      "Place your order easily with a simple and user-friendly ordering process.",
    icon: "⚡",
  },
  {
    number: "03",
    title: "Reliable Service",
    description:
      "A reliable order system designed to make your shopping experience smooth.",
    icon: "✓",
  },
];

function ShirtIllustration() {
  return (
    <svg
      viewBox="0 0 400 400"
      className="h-full w-full"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Purple premium T-shirt illustration"
      role="img"
    >
      <defs>
        <linearGradient id="shirtGradient" x1="70" y1="60" x2="330" y2="350">
          <stop stopColor="#A78BFA" />
          <stop offset="1" stopColor="#6D28D9" />
        </linearGradient>
        <filter id="shirtShadow" x="0" y="0" width="400" height="400">
          <feGaussianBlur stdDeviation="12" />
        </filter>
      </defs>

      <ellipse
        cx="200"
        cy="330"
        rx="115"
        ry="20"
        fill="#7C3AED"
        opacity="0.35"
        filter="url(#shirtShadow)"
      />

      <path
        d="M135 85L170 65C178 85 188 95 200 95C212 95 222 85 230 65L265 85L325 125L290 180L260 162V320H140V162L110 180L75 125L135 85Z"
        fill="url(#shirtGradient)"
        stroke="#C4B5FD"
        strokeWidth="3"
        strokeLinejoin="round"
      />

      <path
        d="M170 65C178 85 188 95 200 95C212 95 222 85 230 65"
        stroke="#DDD6FE"
        strokeWidth="5"
        strokeLinecap="round"
      />

      <path
        d="M140 162V320M260 162V320"
        stroke="#C4B5FD"
        strokeOpacity="0.4"
        strokeWidth="2"
      />

      <text
        x="200"
        y="220"
        textAnchor="middle"
        fill="white"
        fontSize="19"
        fontWeight="bold"
        letterSpacing="3"
      >
        PREMIUM
      </text>

      <text
        x="200"
        y="244"
        textAnchor="middle"
        fill="#DDD6FE"
        fontSize="10"
        letterSpacing="2"
      >
        EVERYDAY STYLE
      </text>
    </svg>
  );
}

export default function HomePage() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#080B18] text-white">
      {/* Background effects */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -left-40 -top-40 h-96 w-96 rounded-full bg-violet-700/20 blur-[120px]" />
        <div className="absolute right-0 top-40 h-96 w-96 rounded-full bg-blue-600/10 blur-[120px]" />
        <div className="absolute bottom-0 left-1/3 h-80 w-80 rounded-full bg-purple-700/10 blur-[120px]" />
      </div>

      {/* Navbar */}
      <header className="relative z-10 border-b border-white/10">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 lg:px-10">
          <Link href="/" className="flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-600 text-xl font-bold shadow-lg shadow-violet-600/30">
              P
            </div>
            <span className="text-xl font-bold tracking-wide">
              PREMIUM<span className="text-violet-400">SHOP</span>
            </span>
          </Link>

          <div className="hidden items-center gap-8 text-sm text-gray-400 md:flex">
            <Link href="/" className="transition hover:text-white">
              Home
            </Link>
            <Link href="/product" className="transition hover:text-white">
              Products
            </Link>
            <a href="#about" className="transition hover:text-white">
              About
            </a>
          </div>

          <Link href="/product">
            <Button
              color="primary"
              radius="full"
              size="md"
              className="bg-violet-600 font-semibold text-white"
            >
              Shop Now
            </Button>
          </Link>
        </nav>
      </header>

      {/* Hero section */}
      <section className="relative z-10 mx-auto grid max-w-7xl items-center gap-12 px-6 py-20 md:grid-cols-2 md:py-28 lg:px-10">
        <div>
          <Chip
            color="secondary"
            variant="flat"
            className="mb-6 border border-violet-500/20 bg-violet-500/10 text-violet-300"
          >
            ✨ Welcome to Premium Shop
          </Chip>

          <h1 className="max-w-xl text-5xl font-extrabold leading-tight tracking-tight sm:text-6xl lg:text-7xl">
            Elevate Your
            <span className="block bg-gradient-to-r from-violet-400 to-blue-400 bg-clip-text text-transparent">
              Everyday Style.
            </span>
          </h1>

          <p className="mt-7 max-w-lg text-base leading-8 text-gray-400 md:text-lg">
            Discover premium products designed for your lifestyle. Enjoy
            quality, comfort and a simple shopping experience.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <Link href="/product">
              <Button
                color="primary"
                radius="full"
                size="lg"
                className="bg-violet-600 px-8 font-semibold text-white shadow-lg shadow-violet-600/30"
              >
                Explore Products →
              </Button>
            </Link>

            <a
              href="#about"
              className="rounded-full border border-white/15 px-7 py-3 text-sm font-semibold text-gray-300 transition hover:border-violet-400 hover:text-white"
            >
              Learn More
            </a>
          </div>

          {/* Stats */}
          <div className="mt-14 grid max-w-md grid-cols-3 gap-5 border-t border-white/10 pt-7">
            <div>
              <h3 className="text-2xl font-bold text-white">100%</h3>
              <p className="mt-1 text-xs text-gray-500">Quality Focus</p>
            </div>
            <div>
              <h3 className="text-2xl font-bold text-white">৳500</h3>
              <p className="mt-1 text-xs text-gray-500">Starting Price</p>
            </div>
            <div>
              <h3 className="text-2xl font-bold text-white">Easy</h3>
              <p className="mt-1 text-xs text-gray-500">Ordering</p>
            </div>
          </div>
        </div>

        {/* Product showcase */}
        <div className="relative mx-auto w-full max-w-lg">
          <div className="absolute inset-10 rounded-full bg-violet-600/20 blur-[90px]" />

          <Card className="relative overflow-hidden border border-white/10 bg-white/[0.04] p-5 shadow-2xl backdrop-blur-xl">
            <div className="flex items-center justify-between">
              <Chip
                color="secondary"
                variant="flat"
                className="bg-violet-500/15 text-violet-300"
              >
                Featured Product
              </Chip>
              <span className="text-xs text-gray-500">PREMIUM COLLECTION</span>
            </div>

            <div className="my-5 flex aspect-square items-center justify-center rounded-3xl bg-gradient-to-br from-[#211744] via-[#17152F] to-[#10182D] p-6">
              <ShirtIllustration />
            </div>

            <div className="flex items-center justify-between gap-4">
              <div>
                <h2 className="text-xl font-bold">Premium T-Shirt</h2>
                <p className="mt-1 text-sm text-gray-400">
                  Comfortable everyday wear
                </p>
              </div>
              <div className="text-right">
                <p className="text-2xl font-bold text-violet-300">৳500</p>
                <p className="text-xs text-gray-500">One piece</p>
              </div>
            </div>

            <Link href="/product" className="mt-6 block">
              <Button
                color="primary"
                radius="lg"
                size="lg"
                className="w-full bg-violet-600 font-semibold text-white"
              >
                View Product →
              </Button>
            </Link>
          </Card>

          <div className="absolute -bottom-5 -left-5 rounded-2xl border border-white/10 bg-[#17152D] px-5 py-3 shadow-xl">
            <p className="text-xs text-gray-400">Shopping made</p>
            <p className="font-bold text-violet-300">Simple & Easy ✦</p>
          </div>
        </div>
      </section>

      {/* Features */}
      <section
        id="about"
        className="relative z-10 border-t border-white/10 bg-white/[0.02] px-6 py-20 lg:px-10"
      >
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-14 max-w-2xl text-center">
            <p className="mb-3 text-sm font-bold uppercase tracking-[0.25em] text-violet-400">
              Why Choose Us
            </p>
            <h2 className="text-3xl font-extrabold sm:text-4xl">
              Shopping Made Better.
            </h2>
            <p className="mt-4 leading-7 text-gray-400">
              We focus on making your shopping experience simple, reliable and
              enjoyable.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {features.map((feature) => (
              <Card
                key={feature.number}
                className="border border-white/10 bg-white/[0.04] p-7 transition duration-300 hover:-translate-y-1 hover:border-violet-500/40"
              >
                <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl bg-violet-500/15 text-2xl text-violet-300">
                  {feature.icon}
                </div>

                <p className="mb-2 text-xs font-bold tracking-widest text-violet-400">
                  {feature.number}
                </p>

                <h3 className="text-xl font-bold">{feature.title}</h3>

                <p className="mt-3 text-sm leading-7 text-gray-400">
                  {feature.description}
                </p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative z-10 px-6 py-20 lg:px-10">
        <div className="mx-auto max-w-5xl overflow-hidden rounded-3xl border border-violet-500/20 bg-gradient-to-r from-[#211744] to-[#151B38] px-7 py-14 text-center sm:px-12">
          <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-violet-300">
            Ready to Shop?
          </p>

          <h2 className="text-3xl font-extrabold sm:text-4xl">
            Find Your Perfect Style.
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-gray-400">
            Explore our featured product and place your order in just a few
            simple steps.
          </p>

          <Link href="/product" className="mt-8 inline-block">
            <Button
              color="primary"
              radius="full"
              size="lg"
              className="bg-violet-600 px-9 font-semibold text-white"
            >
              Order Now →
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 border-t border-white/10 px-6 py-8 lg:px-10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 sm:flex-row">
          <Link href="/" className="text-lg font-bold">
            PREMIUM<span className="text-violet-400">SHOP</span>
          </Link>

          <p className="text-center text-xs text-gray-500">
            © 2026 Premium Shop. All rights reserved.
          </p>

          <Link
            href="/product"
            className="text-sm text-violet-300 transition hover:text-white"
          >
            Shop Products →
          </Link>
        </div>
      </footer>
    </main>
  );
}
