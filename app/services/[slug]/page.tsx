import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHero } from "@/app/components/PageHero";
import { getService, SERVICES } from "@/app/lib/site";

type ServicePageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return SERVICES.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: ServicePageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return { title: "Service" };
  return {
    title: service.name,
    description: service.summary,
  };
}

export default async function ServiceDetailPage({ params }: ServicePageProps) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  const ctaExternal = "external" in service.cta && service.cta.external;
  const secondary =
    "secondaryCta" in service ? service.secondaryCta : undefined;

  return (
    <>
      <PageHero
        kicker={service.kicker}
        title={service.name}
        dek={service.summary}
      />
      <section className="px-5 py-16 md:px-8">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="text-lg leading-relaxed text-black/75">{service.body}</p>
            <ul className="mt-10 space-y-3">
              {service.points.map((point) => (
                <li key={point} className="border-t border-black/10 pt-3">
                  {point}
                </li>
              ))}
            </ul>
          </div>
          <aside className="lg:col-span-4 lg:col-start-9">
            <div className="border border-black/10 p-8">
              <p className="text-label">Next</p>
              {ctaExternal ? (
                <a
                  href={service.cta.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-block bg-black px-5 py-3 text-label text-white"
                >
                  {service.cta.label}
                </a>
              ) : (
                <Link
                  href={service.cta.href}
                  className="mt-5 inline-block bg-black px-5 py-3 text-label text-white"
                >
                  {service.cta.label}
                </Link>
              )}
              {secondary ? (
                "external" in secondary && secondary.external ? (
                  <a
                    href={secondary.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 block text-sm underline"
                  >
                    {secondary.label}
                  </a>
                ) : (
                  <Link href={secondary.href} className="mt-4 block text-sm underline">
                    {secondary.label}
                  </Link>
                )
              ) : null}
              <Link href="/services" className="mt-8 block text-label underline">
                All services
              </Link>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
