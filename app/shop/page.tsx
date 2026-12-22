import type { Metadata } from "next";
import { PageHero } from "@/app/components/PageHero";
import { ProductCard } from "@/app/components/ProductCard";
import { PromoBox } from "@/app/components/PromoBox";
import { getFeaturedProducts } from "@/app/lib/shopify";
import { SHOP_PROMOS } from "@/app/lib/promos";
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

      <section className="px-3 py-12 md:px-4">
        <div className="grid gap-3 md:grid-cols-2">
          {SHOP_PROMOS.slice(0, 2).map((item) => (
            <PromoBox
              key={item.title}
              href={item.href}
              image={item.image}
              kicker={item.kicker}
              title={item.title}
              cta={item.cta}
              external={item.external}
              tall
            />
          ))}
        </div>
        <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {SHOP_PROMOS.slice(2).map((item) => (
            <PromoBox
              key={item.title}
              href={item.href}
              image={item.image}
              kicker={item.kicker}
              title={item.title}
              cta={item.cta}
              external={item.external}
            />
          ))}
        </div>
      </section>

      <section className="px-4 py-12 md:px-8">
        <h2 className="text-section text-center text-[28px]">Featured pieces</h2>
        <p className="mx-auto mt-3 max-w-2xl text-center text-[13px] text-muted">
          {source === "fallback"
            ? "A current edit from the Coconut catalog. Open any piece to shop it live."
            : "Live from the Coconut catalog. Open any piece to shop it on shop.coc0nut.com."}
        </p>
        <div className="mx-auto mt-10 grid max-w-[1400px] gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((product) => (
            <ProductCard key={product.handle} product={product} />
          ))}
        </div>
      </section>

      <section className="border-t border-line px-4 py-12 md:px-8">
        <h2 className="text-section text-center text-[28px]">All collections</h2>
        <ul className="mx-auto mt-8 grid max-w-[1400px] gap-3 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
          {SHOP_COLLECTIONS.map((collection) => (
            <li key={collection.label}>
              <a
                href={collection.href}
                target="_blank"
                rel="noopener noreferrer"
                className="block border border-line px-4 py-4 text-center text-[13px] uppercase tracking-[0.05em] hover:border-ink"
              >
                {collection.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="mt-10 text-center">
          <a
            href={`${SHOP_URL}/collections/all`}
            target="_blank"
            rel="noopener noreferrer"
            className="btn"
          >
            Shop all
          </a>
        </div>
      </section>
    </>
  );
}
