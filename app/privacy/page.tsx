import type { Metadata } from "next";
import { PageHero } from "@/app/components/PageHero";
import { CONTACT, PRIVACY_SHOP_URL } from "@/app/lib/site";

export const metadata: Metadata = {
  title: "Privacy",
  description:
    "How Coconut, LLC handles information collected on coc0nut.com, with a link to the Coconut shop privacy policy.",
};

export default function PrivacyPage() {
  return (
    <>
      <PageHero
        kicker="Privacy"
        title="Privacy Policy"
        dek="This page covers the Coconut corporate website. Purchases on the shop follow the shop privacy policy."
      />
      <section className="px-5 py-16 md:px-8">
        <div className="mx-auto max-w-3xl space-y-8 text-[15px] leading-relaxed text-muted">
          <p>
            Coconut, LLC operates coc0nut.com. This corporate site collects the
            information you choose to send us — for example an email address
            entered in the newsletter form, or a message sent to a Coconut
            inbox. We use that information to respond, to share company and
            membership updates you asked for, and to operate the site.
          </p>
          <p>
            We do not sell personal information. Service providers who host the
            site may process technical data such as IP address and browser type
            as needed to deliver pages securely.
          </p>
          <p>
            Orders, accounts, and checkout on{" "}
            <a
              href={PRIVACY_SHOP_URL}
              className="underline"
              target="_blank"
              rel="noopener noreferrer"
            >
              shop.coc0nut.com
            </a>{" "}
            are covered by the{" "}
            <a
              href={PRIVACY_SHOP_URL}
              className="underline"
              target="_blank"
              rel="noopener noreferrer"
            >
              Coconut shop privacy policy
            </a>
            .
          </p>
          <p>
            Questions about privacy can be sent to{" "}
            <a href={`mailto:${CONTACT.legal}`} className="underline">
              {CONTACT.legal}
            </a>{" "}
            or{" "}
            <a href={`mailto:${CONTACT.info}`} className="underline">
              {CONTACT.info}
            </a>
            . You may also call {CONTACT.tollFree} toll-free.
          </p>
        </div>
      </section>
    </>
  );
}
