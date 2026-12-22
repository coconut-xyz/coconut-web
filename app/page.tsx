import Image from "next/image";
import Link from "next/link";
import { ProductCard } from "@/app/components/ProductCard";
import { SHOP_EDIT } from "@/app/lib/catalog";
import { getFeaturedProducts } from "@/app/lib/shopify";
import {
  EXPLORE_URL,
  MUSIC_URL,
  SERVICES,
  SHOP_URL,
  TV_URL,
} from "@/app/lib/site";

export default async function HomePage() {
  const { products } = await getFeaturedProducts(8);

  return (
    <>
      <section className="relative min-h-[88vh] overflow-hidden bg-black text-white">
        <Image
          src="/brand/legacy-palm.jpg"
          alt="Coconut palm fronds"
          fill
          priority
          className="object-cover object-center opacity-80"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/35 to-black/20" />
        <div className="relative mx-auto flex min-h-[88vh] max-w-7xl flex-col justify-end px-5 pb-16 pt-28 md:px-8 md:pb-24">
          <p className="text-label text-white/70">Coconut, LLC · Honolulu</p>
          <h1 className="text-display mt-5 max-w-5xl text-[clamp(3.2rem,12vw,8.5rem)]">
            Coconut
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/80 md:text-xl">
            A modern lifestyle, commerce, and technology company. Shop the label,
            move money, stay connected, and watch, listen, and travel in one
            family of brands.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href={SHOP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white px-6 py-3 text-label text-black"
            >
              Shop Coconut
            </a>
            <Link
              href="/company"
              className="border border-white/50 px-6 py-3 text-label text-white"
            >
              About the company
            </Link>
          </div>
        </div>
      </section>

      <section className="border-b border-black/10 px-5 py-20 md:px-8 md:py-28">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="text-label text-black/45">The company</p>
            <h2 className="text-section mt-3 text-3xl md:text-5xl">
              From Hawaii, built for daily life.
            </h2>
          </div>
          <div className="lg:col-span-7 lg:col-start-6">
            <p className="text-lg leading-relaxed text-black/70">
              Coconut, LLC is the corporate home for a brand that started in
              Honolulu and now spans apparel, beauty, pantry goods, wireless,
              payments, music, television, travel, and membership. The shop is
              the retail floor. This site is the company: who we are, what we
              operate, and how to reach us.
            </p>
            <Link
              href="/company"
              className="mt-8 inline-block text-label underline underline-offset-4"
            >
              Read the Coconut story
            </Link>
          </div>
        </div>
      </section>

      <section className="px-5 py-20 md:px-8 md:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="text-label text-black/45">Shop</p>
              <h2 className="text-section mt-3 text-3xl md:text-5xl">
                The Coconut collection
              </h2>
            </div>
            <Link href="/shop" className="text-label underline underline-offset-4">
              Shop hub
            </Link>
          </div>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {SHOP_EDIT.map((item) => (
              <a
                key={item.title}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group block"
              >
                <div className="relative aspect-[4/5] overflow-hidden bg-neutral-100">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    className="object-contain p-8 transition duration-500 group-hover:scale-[1.03]"
                  />
                </div>
                <p className="mt-4 text-label">{item.title}</p>
              </a>
            ))}
          </div>
          <div className="mt-16 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {products.slice(0, 4).map((product) => (
              <ProductCard key={product.handle} product={product} />
            ))}
          </div>
        </div>
      </section>

      <section className="bg-black px-5 py-20 text-white md:px-8 md:py-28">
        <div className="mx-auto max-w-7xl">
          <p className="text-label text-white/45">Services</p>
          <h2 className="text-section mt-3 max-w-3xl text-3xl md:text-5xl">
            Nine ways Coconut shows up after the shop.
          </h2>
          <ul className="mt-14 grid gap-10 md:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((service) => (
              <li key={service.slug}>
                <Link href={`/services/${service.slug}`} className="group block">
                  <p className="text-label text-white/40">{service.kicker}</p>
                  <h3 className="text-section mt-2 text-2xl group-hover:underline">
                    {service.name}
                  </h3>
                  <p className="mt-3 max-w-sm text-white/65">{service.summary}</p>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="grid lg:grid-cols-3">
        <a
          href={MUSIC_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="border-b border-black/10 px-8 py-16 hover:bg-neutral-50 lg:border-b-0 lg:border-r"
        >
          <p className="text-label text-black/45">Listen</p>
          <h2 className="text-section mt-3 text-3xl">Music</h2>
          <p className="mt-4 text-black/65">Open Coconut Music.</p>
        </a>
        <a
          href={TV_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="border-b border-black/10 px-8 py-16 hover:bg-neutral-50 lg:border-b-0 lg:border-r"
        >
          <p className="text-label text-black/45">Watch</p>
          <h2 className="text-section mt-3 text-3xl">TV</h2>
          <p className="mt-4 text-black/65">
            Original Coconut programming, $4.99 a month after a 30-day trial.
          </p>
        </a>
        <a
          href={EXPLORE_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="px-8 py-16 hover:bg-neutral-50"
        >
          <p className="text-label text-black/45">Go</p>
          <h2 className="text-section mt-3 text-3xl">#Explore</h2>
          <p className="mt-4 text-black/65">Flights and the start of a trip.</p>
        </a>
      </section>
    </>
  );
}
