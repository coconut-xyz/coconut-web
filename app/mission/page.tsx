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
            <p className="text-label text-black/45">01</p>
            <h2 className="text-section mt-3 text-2xl">Lifestyle</h2>
            <p className="mt-4 leading-relaxed text-black/70">
              Apparel, swim, beauty, and pantry goods should feel edited. The
              shop is a wardrobe and a household, not a warehouse. Hawaii Story
              pieces carry the islands in the lettering; everyday staples carry
              them in the cut.
            </p>
          </article>
          <article>
            <p className="text-label text-black/45">02</p>
            <h2 className="text-section mt-3 text-2xl">Commerce</h2>
            <p className="mt-4 leading-relaxed text-black/70">
              The store at shop.coc0nut.com is the retail expression of the
              brand. This corporate site points there on purpose. Checkout,
              inventory, and fulfillment stay on the shop; story, membership,
              and company information stay here.
            </p>
          </article>
          <article>
            <p className="text-label text-black/45">03</p>
            <h2 className="text-section mt-3 text-2xl">Technology</h2>
            <p className="mt-4 leading-relaxed text-black/70">
              Pay, wireless, the app, and AI are how Coconut stays with a member
              after the bag is packed. Music, TV, news, and travel complete the
              day. The mission is to keep those services coherent, reachable,
              and unmistakably Coconut.
            </p>
          </article>
        </div>
      </section>

      <section className="border-t border-black/10 px-5 py-16 md:px-8">
        <div className="mx-auto max-w-3xl">
          <h2 className="text-section text-3xl">How the brand speaks</h2>
          <p className="mt-6 leading-relaxed text-black/70">
            Helvetica. Black and white. Photography with room around it. Copy
            that is direct. Coconut does not decorate its way into attention.
            The wordmark, the palm, and the work are enough.
          </p>
          <Link
            href="/company"
            className="mt-8 inline-block text-label underline underline-offset-4"
          >
            Back to About Coconut
          </Link>
        </div>
      </section>
    </>
  );
}
