type PageHeroProps = {
  kicker: string;
  title: string;
  dek?: string;
};

export function PageHero({ kicker, title, dek }: PageHeroProps) {
  return (
    <section className="border-b border-black/10 px-5 py-16 md:px-8 md:py-24">
      <div className="mx-auto max-w-7xl">
        <p className="text-label text-black/45">{kicker}</p>
        <h1 className="text-display mt-4 max-w-4xl text-[clamp(2.6rem,7vw,5.5rem)]">
          {title}
        </h1>
        {dek ? (
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-black/65">
            {dek}
          </p>
        ) : null}
      </div>
    </section>
  );
}
