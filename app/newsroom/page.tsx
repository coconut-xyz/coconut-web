import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/app/components/PageHero";
import { NEWSROOM_STORIES, SHOP_URL } from "@/app/lib/site";

export const metadata: Metadata = {
  title: "Newsroom",
  description:
    "Coconut newsroom: company announcements, wireless, television, and the opening of coc0nut.com.",
};

export default function NewsroomPage() {
  return (
    <>
      <PageHero
        kicker="Newsroom"
        title="Dispatches from Coconut"
        dek="Company news, service launches, and the record of what Coconut is building."
      />
      <section className="px-5 py-16 md:px-8">
        <div className="mx-auto max-w-7xl divide-y divide-line">
          {NEWSROOM_STORIES.map((story) => {
            const inner = (
              <>
                <p className="text-label text-muted">{story.date}</p>
                <h2 className="text-section mt-3 text-[22px] md:text-[28px]">
                  {story.title}
                </h2>
                <p className="mt-3 max-w-3xl text-[14px] text-muted">{story.dek}</p>
              </>
            );
            return story.external ? (
              <a
                key={story.slug}
                href={story.href}
                target="_blank"
                rel="noopener noreferrer"
                className="block py-10 hover:opacity-70"
              >
                {inner}
              </a>
            ) : (
              <Link
                key={story.slug}
                href={story.href}
                className="block py-10 hover:opacity-70"
              >
                {inner}
              </Link>
            );
          })}
        </div>
        <p className="mx-auto mt-8 max-w-7xl text-[13px] text-muted">
          Product and community posts also run in the{" "}
          <a
            href={`${SHOP_URL}/blogs/news`}
            className="underline"
            target="_blank"
            rel="noopener noreferrer"
          >
            shop journal
          </a>
          .
        </p>
      </section>
    </>
  );
}
