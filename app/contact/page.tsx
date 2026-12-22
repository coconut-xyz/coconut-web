import type { Metadata } from "next";
import { PageHero } from "@/app/components/PageHero";
import { CONTACT } from "@/app/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Coconut, LLC: toll-free 1-888-402-1945, local 1-808-563-4675, and company email addresses.",
};

const desks = [
  {
    title: "Global sales & support",
    lines: [
      { label: CONTACT.tollFree, href: CONTACT.tollFreeHref, note: "Toll-free" },
      { label: CONTACT.local, href: CONTACT.localHref, note: "Local" },
    ],
  },
  {
    title: "General information",
    lines: [{ label: CONTACT.info, href: `mailto:${CONTACT.info}` }],
  },
  {
    title: "Sales",
    lines: [{ label: CONTACT.sales, href: `mailto:${CONTACT.sales}` }],
  },
  {
    title: "Membership services",
    lines: [{ label: CONTACT.membership, href: `mailto:${CONTACT.membership}` }],
  },
  {
    title: "Legal",
    lines: [
      { label: CONTACT.direct, href: CONTACT.directHref, note: "Direct" },
      { label: CONTACT.legal, href: `mailto:${CONTACT.legal}` },
    ],
  },
  {
    title: "Support",
    lines: [{ label: CONTACT.support, href: `mailto:${CONTACT.support}` }],
  },
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        kicker="Contact"
        title="Reach Coconut, LLC"
        dek="Sales, membership, legal, and general information. Use the desk that matches the question."
      />
      <section className="px-5 py-16 md:px-8">
        <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-2 lg:grid-cols-3">
          {desks.map((desk) => (
            <article key={desk.title} className="border-t border-line pt-6">
              <h2 className="text-label">{desk.title}</h2>
              <ul className="mt-4 space-y-3">
                {desk.lines.map((line) => (
                  <li key={line.label}>
                    <a href={line.href} className="text-[18px] hover:underline">
                      {line.label}
                    </a>
                    {"note" in line && line.note ? (
                      <span className="mt-1 block text-[13px] text-muted">
                        {line.note}
                      </span>
                    ) : null}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
