import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/app/components/PageHero";
import { CONTACT } from "@/app/lib/site";

export const metadata: Metadata = {
  title: "Membership",
  description:
    "Coconut membership connects shop, pay, wireless, and media. Contact membership services at membership@coc0nut.com.",
};

export default function MembershipPage() {
  return (
    <>
      <PageHero
        kicker="Membership"
        title="One Coconut membership"
        dek="Membership is the thread across shop, pay, wireless, and media. The desk is open for account questions and enrollment."
      />
      <section className="px-5 py-16 md:px-8">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-2">
          <div>
            <h2 className="text-section text-3xl">What membership holds</h2>
            <ul className="mt-8 space-y-4 text-black/70">
              <li>A Coconut account that can sit beside Pay and Wireless.</li>
              <li>Notes on shop arrivals, events, and member offers.</li>
              <li>A direct line to membership services.</li>
              <li>A path into Coconut TV, Music, and the app as they open.</li>
            </ul>
          </div>
          <div className="border border-black/10 p-8">
            <p className="text-label">Membership services</p>
            <p className="mt-4 text-lg">
              <a href={`mailto:${CONTACT.membership}`} className="underline">
                {CONTACT.membership}
              </a>
            </p>
            <p className="mt-4 text-black/65">
              Toll-free{" "}
              <a href={CONTACT.tollFreeHref} className="underline">
                {CONTACT.tollFree}
              </a>
            </p>
            <Link
              href="/contact"
              className="mt-8 inline-block text-label underline underline-offset-4"
            >
              All contact details
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
