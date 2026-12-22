import { HeroSlider } from "@/app/components/HeroSlider";
import { ProductCard } from "@/app/components/ProductCard";
import { PromoBox } from "@/app/components/PromoBox";
import { getFeaturedProducts } from "@/app/lib/shopify";
import { SERVICE_PROMOS, SHOP_PROMOS } from "@/app/lib/promos";

export default async function HomePage() {
  const { products } = await getFeaturedProducts(8);

  return (
    <>
      <HeroSlider />

      <section className="px-3 py-12 md:px-4 md:py-16">
        <h2 className="text-section mb-8 text-center text-[28px] md:text-[32px]">
          Shop departments
        </h2>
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

      <section className="px-4 py-12 md:px-8 md:py-16">
        <h2 className="text-section mb-10 text-center text-[28px] md:text-[32px]">
          Our collection
        </h2>
        <div className="mx-auto grid max-w-[1400px] gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {products.slice(0, 8).map((product) => (
            <ProductCard key={product.handle} product={product} />
          ))}
        </div>
      </section>

      <section className="px-3 py-12 md:px-4 md:py-16">
        <h2 className="text-section mb-8 text-center text-[28px] md:text-[32px]">
          Coconut services
        </h2>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICE_PROMOS.map((item) => (
            <PromoBox
              key={item.slug}
              href={`/services/${item.slug}`}
              image={item.image}
              kicker={item.kicker}
              title={item.title}
              cta="Explore"
            />
          ))}
        </div>
      </section>
    </>
  );
}
