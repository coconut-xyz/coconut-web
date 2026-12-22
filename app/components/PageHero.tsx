type PageHeroProps = {
  kicker: string;
  title: string;
  dek?: string;
};

export function PageHero({ kicker, title, dek }: PageHeroProps) {
  return (
    <section className="border-b border-line px-5 py-14 text-center md:px-8 md:py-16">
      <div className="mx-auto max-w-3xl">
        <p className="text-label text-muted">{kicker}</p>
        <h1 className="text-display mt-3 text-[32px] md:text-[44px]">{title}</h1>
        {dek ? (
          <p className="mx-auto mt-5 max-w-2xl text-[15px] leading-relaxed text-muted">
            {dek}
          </p>
        ) : null}
      </div>
    </section>
  );
}
