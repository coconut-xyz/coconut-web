import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/app/components/PageHero";
import { SERVICES } from "@/app/lib/site";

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
      <section className="px-5 py-16 md:px-8">
        <ul className="mx-auto grid max-w-7xl gap-10 md:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service) => (
            <li key={service.slug} className="border-t border-black/10 pt-6">
              <Link href={`/services/${service.slug}`} className="group block">
                <p className="text-label text-black/40">{service.kicker}</p>
                <h2 className="text-section mt-2 text-3xl group-hover:underline">
                  {service.name}
                </h2>
                <p className="mt-4 text-black/65">{service.summary}</p>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
