import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/app/components/PageHero";

export const metadata: Metadata = {
  title: "Brand & Mission",
  description:
    "The Coconut mission: a Honolulu brand for lifestyle, commerce, and technology, held in a strict black-and-white system.",
};

export default function MissionPage() {
  return (
    <>
      <PageHero
        kicker="Brand & mission"
        title="Clear type. Honest goods. One Coconut account."
        dek="Coconut exists to put shop, service, and media in the same family — designed with restraint, sold without noise."
      />

      <section className="px-5 py-16 md:px-8">
        <div className="mx-auto grid max-w-7xl gap-16 lg:grid-cols-3">
          <article>
            <p className="text-label text-muted">01</p>
            <h2 className="text-section mt-3 text-[22px]">Lifestyle</h2>
            <p className="mt-4 text-[14px] leading-relaxed text-muted">
              Apparel, swim, beauty, and pantry goods should feel edited. The
              shop is a wardrobe and a household, not a warehouse. Hawaii Story
              pieces carry the islands in the lettering; everyday staples carry
              them in the cut.
            </p>
          </article>
          <article>
            <p className="text-label text-muted">02</p>
            <h2 className="text-section mt-3 text-[22px]">Commerce</h2>
            <p className="mt-4 text-[14px] leading-relaxed text-muted">
              The store at shop.coc0nut.com is the retail expression of the
              brand. This corporate site points there on purpose. Checkout,
              inventory, and fulfillment stay on the shop; story, membership,
              and company information stay here.
            </p>
          </article>
          <article>
            <p className="text-label text-muted">03</p>
            <h2 className="text-section mt-3 text-[22px]">Technology</h2>
            <p className="mt-4 text-[14px] leading-relaxed text-muted">
              Pay, wireless, the app, and AI are how Coconut stays with a member
              after the bag is packed. Music, TV, news, and travel complete the
              day. The mission is to keep those services coherent, reachable,
              and unmistakably Coconut.
            </p>
          </article>
        </div>
      </section>

      <section className="border-t border-line px-5 py-16 md:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-section text-[28px]">How the brand speaks</h2>
          <p className="mt-6 text-[15px] leading-relaxed text-muted">
            Helvetica. Charcoal and white. Photography with room around it. Copy
            that is direct. Coconut does not decorate its way into attention.
            The wordmark, the palm, and the work are enough.
          </p>
          <Link href="/company" className="btn mt-8">
            Back to About Coconut
          </Link>
        </div>
      </section>
    </>
  );
}
