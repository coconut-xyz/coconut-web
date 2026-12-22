import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageHero } from "@/app/components/PageHero";
import { SERVICES } from "@/app/lib/site";

export const metadata: Metadata = {
  title: "About Coconut",
  description:
    "Coconut, LLC is a Honolulu lifestyle, commerce, and technology company spanning shop, pay, wireless, media, and membership.",
};

export default function CompanyPage() {
  return (
    <>
      <PageHero
        kicker="Company"
        title="About Coconut"
        dek="Coconut, LLC is a lifestyle, commerce, and technology company with roots in Honolulu, Hawaii."
      />

      <section className="px-5 py-16 md:px-8">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-2">
          <div className="relative min-h-[420px] overflow-hidden bg-black">
            <Image
              src="/brand/legacy-palm.jpg"
              alt="Palm fronds, the Coconut brand image"
              fill
              className="object-cover"
            />
          </div>
          <div className="flex flex-col justify-center">
            <p className="text-label text-black/45">Hawaii roots</p>
            <h2 className="text-section mt-3 text-3xl md:text-4xl">
              Founded in Honolulu. Built for how people actually live.
            </h2>
            <p className="mt-6 leading-relaxed text-black/70">
              Coconut was founded in Honolulu. The islands set the pace: sun,
              water, family, and a practical sense of what belongs in a day. The
              palm mark and the black-and-white system come from that place —
              high contrast, little decoration, and objects that earn their
              keep.
            </p>
            <p className="mt-4 leading-relaxed text-black/70">
              From that start the company grew a shop, a membership, and a set
              of services that sit next to daily life: pay, wireless, music,
              television, food, travel, news, the app, and AI. coc0nut.com is
              the corporate hub. shop.coc0nut.com is the store.
            </p>
          </div>
        </div>
      </section>

      <section className="border-t border-black/10 px-5 py-16 md:px-8">
        <div className="mx-auto max-w-7xl">
          <p className="text-label text-black/45">Ecosystem</p>
          <h2 className="text-section mt-3 text-3xl md:text-4xl">
            One company. A full Coconut day.
          </h2>
          <ul className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((service) => (
              <li key={service.slug} className="border-t border-black/10 pt-5">
                <Link href={`/services/${service.slug}`} className="group block">
                  <h3 className="text-section text-2xl group-hover:underline">
                    {service.name}
                  </h3>
                  <p className="mt-3 text-black/65">{service.summary}</p>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-black px-5 py-16 text-white md:px-8">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-label text-white/45">Mission</p>
            <h2 className="text-section mt-3 max-w-2xl text-3xl">
              Make the useful things beautiful, and keep them in one family.
            </h2>
          </div>
          <Link
            href="/mission"
            className="text-label underline underline-offset-4"
          >
            Brand & mission
          </Link>
        </div>
      </section>
    </>
  );
}
