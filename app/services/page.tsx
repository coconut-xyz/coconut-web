import type { Metadata } from "next";
import { PageHero } from "@/app/components/PageHero";
import { PromoBox } from "@/app/components/PromoBox";
import { SERVICE_PROMOS } from "@/app/lib/promos";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Coconut services: Pay, Wireless, Music, TV, Food, Travel, News, App, and AI.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        kicker="Services"
        title="The Coconut ecosystem"
        dek="Nine services sit beside the shop. Each one has a dedicated page, with live destinations where they already exist."
      />
      <section className="px-3 py-12 md:px-4">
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
