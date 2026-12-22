"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { SHOP_URL } from "@/app/lib/site";

const SLIDES = [
  {
    image: "/brand/legacy-palm.jpg",
    fit: "cover" as const,
    position: "object-center",
    kicker: "Coconut, LLC · Honolulu",
    title: "Every day savings",
    dek: "Take 10% off all items in the Coconut shop.",
    primary: { label: "Shop now", href: SHOP_URL, external: true },
    secondary: { label: "Explore Coconut", href: "/company", external: false },
  },
  {
    image:
      "https://cdn.shopify.com/s/files/1/0823/9133/5111/files/unisex-pique-polo-shirt-black-front-6b1cb2cc32a81.png?v=1797042905",
    fit: "contain" as const,
    position: "object-contain",
    kicker: "The Coconut collection",
    title: "Shop the label",
    dek: "Apparel, swim, beauty, tech, and pantry goods.",
    primary: {
      label: "Shop now",
      href: `${SHOP_URL}/collections/all`,
      external: true,
    },
    secondary: { label: "Explore Coconut", href: "/shop", external: false },
  },
  {
    image:
      "https://cdn.shopify.com/s/files/1/0823/9133/5111/files/magsafe-tough-case-for-iphone-matte-iphone-17-pro-front-6b050247ee4e6.png?v=1795490384",
    fit: "contain" as const,
    position: "object-contain",
    kicker: "Coconut services",
    title: "One brand family",
    dek: "Pay, wireless, music, TV, food, travel, news, app, and AI.",
    primary: { label: "Shop now", href: "/services", external: false },
    secondary: { label: "Explore Coconut", href: "/company", external: false },
  },
] as const;

export function HeroSlider() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(() => {
      setIndex((current) => (current + 1) % SLIDES.length);
    }, 7000);
    return () => window.clearInterval(timer);
  }, [paused]);

  const slide = SLIDES[index];

  function go(next: number) {
    setPaused(true);
    setIndex((next + SLIDES.length) % SLIDES.length);
  }

  return (
    <section className="relative h-[62vh] min-h-[420px] w-full overflow-hidden bg-wash md:h-[72vh]">
      {SLIDES.map((item, slideIndex) => (
        <div
          key={item.title}
          className={`absolute inset-0 transition-opacity duration-700 ${
            slideIndex === index ? "opacity-100" : "pointer-events-none opacity-0"
          }`}
        >
          <Image
            src={item.image}
            alt=""
            fill
            priority={slideIndex === 0}
            className={
              item.fit === "contain"
                ? "object-contain object-left p-8 md:object-[18%_center]"
                : `object-cover ${item.position}`
            }
          />
        </div>
      ))}

      <div className="relative z-10 flex h-full items-center justify-center px-6">
        <div className="mx-12 w-full max-w-xl bg-white/92 px-6 py-8 text-center md:mx-16 md:px-12 md:py-10">
          <p className="text-label text-muted">{slide.kicker}</p>
          <h1 className="text-display mt-3 text-[28px] text-ink md:text-[40px]">
            {slide.title}
          </h1>
          <p className="mt-4 text-[15px] text-ink/80">{slide.dek}</p>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            {slide.primary.external ? (
              <a
                href={slide.primary.href}
                target="_blank"
                rel="noopener noreferrer"
                className="btn"
              >
                {slide.primary.label}
              </a>
            ) : (
              <Link href={slide.primary.href} className="btn">
                {slide.primary.label}
              </Link>
            )}
            {slide.secondary.external ? (
              <a
                href={slide.secondary.href}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline"
              >
                {slide.secondary.label}
              </a>
            ) : (
              <Link href={slide.secondary.href} className="btn btn-outline">
                {slide.secondary.label}
              </Link>
            )}
          </div>
        </div>
      </div>

      <button
        type="button"
        aria-label="Previous slide"
        className="absolute left-3 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center border border-line bg-white text-xl text-ink md:left-6"
        onClick={() => go(index - 1)}
      >
        ‹
      </button>
      <button
        type="button"
        aria-label="Next slide"
        className="absolute right-3 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center border border-line bg-white text-xl text-ink md:right-6"
        onClick={() => go(index + 1)}
      >
        ›
      </button>

      <div className="absolute bottom-5 left-0 right-0 z-10 flex justify-center gap-2">
        {SLIDES.map((item, slideIndex) => (
          <button
            key={item.title}
            type="button"
            aria-label={`Go to slide ${slideIndex + 1}`}
            className={`h-2.5 w-2.5 border border-ink ${
              slideIndex === index ? "bg-ink" : "bg-white"
            }`}
            onClick={() => {
              setPaused(true);
              setIndex(slideIndex);
            }}
          />
        ))}
      </div>
    </section>
  );
}
