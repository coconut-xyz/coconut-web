import type { Metadata } from "next";
import Image from "next/image";
import { PageHero } from "@/app/components/PageHero";
import { ProductCard } from "@/app/components/ProductCard";
import { SHOP_EDIT } from "@/app/lib/catalog";
import { getFeaturedProducts } from "@/app/lib/shopify";
import { SHOP_COLLECTIONS, SHOP_URL } from "@/app/lib/site";

export const metadata: Metadata = {
  title: "Shop",
  description:
    "Shop Coconut apparel, swimwear, beauty, tech, and pantry goods at shop.coc0nut.com.",
};

export default async function ShopPage() {
  const { products, source } = await getFeaturedProducts(8);

  return (
    <>
      <PageHero
        kicker="Shop"
        title="The Coconut shop"
        dek="Apparel, swim, beauty, tech, and pantry goods live on shop.coc0nut.com. Browse the departments here, then check out on the shop."
      />

      <section className="px-5 py-16 md:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 className="text-section text-3xl">Departments</h2>
            <a
              href={`${SHOP_URL}/collections/all`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-label underline underline-offset-4"
            >
              Shop all
            </a>
          </div>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {SHOP_EDIT.map((item) => (
              <a
                key={item.title}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group block"
              >
                <div className="relative aspect-[5/4] overflow-hidden bg-neutral-100">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    sizes="(min-width: 1024px) 33vw, 50vw"
                    className="object-contain p-8 transition duration-500 group-hover:scale-[1.03]"
                  />
                </div>
                <p className="mt-4 text-label">{item.title}</p>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-black/10 px-5 py-16 md:px-8">
        <div className="mx-auto max-w-7xl">
          <h2 className="text-section text-3xl">Featured pieces</h2>
          <p className="mt-3 max-w-2xl text-black/60">
            {source === "fallback"
              ? "A current edit from the Coconut catalog. Open any piece to shop it live."
              : "Live from the Coconut catalog. Open any piece to shop it on shop.coc0nut.com."}
          </p>
          <div className="mt-10 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {products.map((product) => (
              <ProductCard key={product.handle} product={product} />
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-black/10 px-5 py-16 md:px-8">
        <div className="mx-auto max-w-7xl">
          <h2 className="text-section text-3xl">All collections</h2>
          <ul className="mt-8 grid gap-3 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
            {SHOP_COLLECTIONS.map((collection) => (
              <li key={collection.label}>
                <a
                  href={collection.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block border border-black/10 px-4 py-4 text-sm hover:border-black"
                >
                  {collection.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
