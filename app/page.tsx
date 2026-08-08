import Link from "next/link";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-black text-white">
      {/* Slim top bar */}
      <header className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-4 text-label text-white/90">
        <Link href="/" className="text-sm font-bold tracking-tight normal-case">
          Coconut
        </Link>
        <nav className="hidden gap-8 md:flex">
          <Link href="/about" className="hover:text-white">
            About
          </Link>
          <Link href="/products" className="hover:text-white">
            Products
          </Link>
          <Link href="/services" className="hover:text-white">
            Services
          </Link>
          <Link href="/shop" className="hover:text-white">
            Shop
          </Link>
        </nav>
        <div className="flex items-center gap-4">
          <Link href="/account" className="hover:text-white">
            Sign in
          </Link>
          <Link
            href="/account/create"
            className="rounded-full border border-white/40 px-4 py-1.5 hover:bg-white hover:text-black transition-colors"
          >
            Create account
          </Link>
        </div>
      </header>

      {/* Hero — American Apparel scale type */}
      <section className="relative flex min-h-screen flex-col justify-end px-6 pb-24 pt-32">
        <div
          className="pointer-events-none absolute inset-0 bg-[url('/hero-palm.jpg')] bg-cover bg-center opacity-40"
          aria-hidden
        />
        <div className="relative z-10 max-w-[100vw]">
          <h1 className="text-display text-[clamp(3.5rem,14vw,10rem)] text-white">
            Coconut
          </h1>
          <p className="mt-6 max-w-md text-lg text-white/70">
            Watch, shop, connect, travel, and eat.
          </p>
        </div>
      </section>

      {/* Editorial section rhythm */}
      <section className="border-t border-white/10 bg-white px-6 py-24 text-black">
        <p className="text-label text-gray-500">The day, edited</p>
        <h2 className="text-section mt-3 text-3xl md:text-5xl">
          Top stories across every lane.
        </h2>
        <p className="mt-6 max-w-xl text-gray-600">
          News, live. Refreshed hourly. Editorial, culture, and dispatches from
          the Coconut desk.
        </p>
        <Link
          href="/news"
          className="mt-10 inline-block text-label border-b border-black pb-1"
        >
          All news
        </Link>
      </section>

      {/* Service strip — focused, not card-grid dense */}
      <section className="bg-black px-6 py-24 text-white">
        <p className="text-label text-white/50">Services</p>
        <ul className="mt-12 grid gap-12 md:grid-cols-2 lg:grid-cols-3">
          {[
            {
              title: "Pay",
              body: "One account. Seven card finishes. Send, receive, save and spend.",
              href: "/pay",
            },
            {
              title: "Wireless",
              body: "5G nationwide on your existing phone. No contracts.",
              href: "/wireless",
            },
            {
              title: "Shop",
              body: "The Coconut label and Our Collection — small runs, made to move with you.",
              href: "/shop",
            },
            {
              title: "Travel",
              body: "Flights, stays and experiences on one itinerary.",
              href: "/travel",
            },
            {
              title: "TV",
              body: "Films and shows from the Coconut studio.",
              href: "/tv",
            },
            {
              title: "Social",
              body: "Community and creators on Coconut Social.",
              href: "/social",
            },
          ].map((item) => (
            <li key={item.title}>
              <Link href={item.href} className="group block">
                <h3 className="text-section text-2xl group-hover:underline">
                  {item.title}
                </h3>
                <p className="mt-3 max-w-sm text-white/60">{item.body}</p>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <footer className="border-t border-white/10 bg-black px-6 py-12 text-label text-white/50">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <span>Coconut</span>
          <div className="flex gap-6">
            <Link href="/company">Company</Link>
            <Link href="/business">Coconut for Business</Link>
            <Link href="/account">Account</Link>
          </div>
        </div>
      </footer>
    </main>
  );
}
