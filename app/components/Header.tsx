"use client";

import Link from "next/link";
import { useEffect, useId, useState } from "react";
import { BrandLogo } from "@/app/components/BrandLogo";
import { cn } from "@/app/lib/cn";
import {
  COMPANY_MEGA,
  DIRECT_NAV,
  SERVICES_MEGA,
  SHOP_MEGA,
  SHOP_URL,
  type MegaColumn,
  type NavLink,
} from "@/app/lib/site";

type MegaKey = "shop" | "services" | "company";

const MEGAS: Record<
  MegaKey,
  {
    label: string;
    href: string;
    columns: MegaColumn[];
    promo: { image: string; title: string; dek: string; href: string };
  }
> = {
  shop: {
    label: "Shop",
    href: "/shop",
    columns: SHOP_MEGA,
    promo: {
      image:
        "https://cdn.shopify.com/s/files/1/0823/9133/5111/files/hawaii-story-ls-black-1.png?v=1795592952",
      title: "Shop all",
      dek: "Shop the full Coconut collection",
      href: `${SHOP_URL}/collections/all`,
    },
  },
  services: {
    label: "Services",
    href: "/services",
    columns: SERVICES_MEGA,
    promo: {
      image: "/brand/coconut-tv.jpg",
      title: "Coconut TV",
      dek: "Watch from anywhere",
      href: "/services/tv",
    },
  },
  company: {
    label: "Company",
    href: "/company",
    columns: COMPANY_MEGA,
    promo: {
      image: "/brand/legacy-palm.jpg",
      title: "About Coconut",
      dek: "Honolulu roots, one brand family",
      href: "/company",
    },
  },
};

function NavAnchor({
  link,
  className,
  onClick,
}: {
  link: NavLink;
  className?: string;
  onClick?: () => void;
}) {
  if (link.external) {
    return (
      <a
        href={link.href}
        className={className}
        onClick={onClick}
        target="_blank"
        rel="noopener noreferrer"
      >
        {link.label}
      </a>
    );
  }
  return (
    <Link href={link.href} className={className} onClick={onClick}>
      {link.label}
    </Link>
  );
}

function IconSearch() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.5">
      <circle cx="11" cy="11" r="6.5" />
      <path d="M16 16.5 20.5 21" />
    </svg>
  );
}

function IconAccount() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.5">
      <circle cx="12" cy="8" r="3.2" />
      <path d="M5 19c1.4-3.2 3.8-4.8 7-4.8s5.6 1.6 7 4.8" />
    </svg>
  );
}

function IconBag() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M6 8h12l-1 12H7L6 8Z" />
      <path d="M9 8V7a3 3 0 0 1 6 0v1" />
    </svg>
  );
}

export function Header() {
  const [openMega, setOpenMega] = useState<MegaKey | null>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [announcementOpen, setAnnouncementOpen] = useState(true);
  const [mobileSection, setMobileSection] = useState<MegaKey | null>(null);
  const drawerId = useId();

  useEffect(() => {
    document.body.style.overflow = drawerOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [drawerOpen]);

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpenMega(null);
        setDrawerOpen(false);
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <header
      className="relative sticky top-0 z-50 bg-white"
      onMouseLeave={() => setOpenMega(null)}
    >
      {announcementOpen ? (
        <div className="relative bg-ink px-10 py-2 text-center text-white">
          <p className="text-[11px] uppercase leading-relaxed tracking-[0.08em]">
            Free local delivery on purchases over $75
            <span className="mx-2 text-white/40">·</span>
            Use code Kamaaina
            <span className="mx-2 text-white/40">·</span>
            <a
              href={`${SHOP_URL}/collections/all`}
              className="underline underline-offset-2"
              target="_blank"
              rel="noopener noreferrer"
            >
              See details
            </a>
          </p>
          <button
            type="button"
            className="absolute right-3 top-1/2 -translate-y-1/2 px-2 text-lg leading-none text-white/70 hover:text-white"
            aria-label="Dismiss announcement"
            onClick={() => setAnnouncementOpen(false)}
          >
            ×
          </button>
        </div>
      ) : null}

      <div className="border-b border-line">
        <div className="relative mx-auto flex max-w-[1400px] items-center justify-between px-4 py-4 md:px-8">
          <button
            type="button"
            className="flex h-10 w-10 items-center justify-center lg:hidden"
            aria-expanded={drawerOpen}
            aria-controls={drawerId}
            aria-label={drawerOpen ? "Close menu" : "Open menu"}
            onClick={() => setDrawerOpen((value) => !value)}
          >
            <span className="flex flex-col gap-1.5">
              <span className="block h-px w-5 bg-ink" />
              <span className="block h-px w-5 bg-ink" />
              <span className="block h-px w-3 bg-ink" />
            </span>
          </button>

          <div className="lg:hidden">
            <BrandLogo priority />
          </div>

          <div className="hidden lg:block">
            <BrandLogo priority />
          </div>

          <nav className="absolute left-1/2 hidden -translate-x-1/2 lg:block">
            <ul className="flex items-center gap-6">
              <li>
                <Link href="/" className="text-label hover:text-muted">
                  Home
                </Link>
              </li>
              {(Object.keys(MEGAS) as MegaKey[]).map((key) => (
                <li key={key} onMouseEnter={() => setOpenMega(key)}>
                  <Link
                    href={MEGAS[key].href}
                    className={cn(
                      "text-label hover:text-muted",
                      openMega === key && "text-muted",
                    )}
                    aria-expanded={openMega === key}
                    aria-haspopup="true"
                    onFocus={() => setOpenMega(key)}
                  >
                    {MEGAS[key].label}
                  </Link>
                </li>
              ))}
              {DIRECT_NAV.map((link) => (
                <li key={link.label}>
                  <NavAnchor link={link} className="text-label hover:text-muted" />
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-3 text-ink">
            <a
              href={`${SHOP_URL}/search`}
              aria-label="Search the Coconut shop"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex"
            >
              <IconSearch />
            </a>
            <Link href="/membership" aria-label="Membership" className="hidden sm:inline-flex">
              <IconAccount />
            </Link>
            <a
              href={`${SHOP_URL}/cart`}
              aria-label="Shop bag"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-label"
            >
              <IconBag />
              <span className="hidden md:inline">Bag</span>
            </a>
          </div>
        </div>

        {openMega ? (
          <div
            className="absolute inset-x-0 top-full hidden border-b border-line bg-white shadow-[0_18px_30px_rgba(0,0,0,0.06)] lg:block"
          >
            <div className="mx-auto grid max-w-[1400px] grid-cols-[1fr_280px] gap-10 px-8 py-10">
              <div className="grid grid-cols-3 gap-8">
                {MEGAS[openMega].columns.map((column) => (
                  <div key={column.title}>
                    <p className="text-label">{column.title}</p>
                    <ul className="mt-4 space-y-2">
                      {column.links.map((link) => (
                        <li key={link.label}>
                          <NavAnchor
                            link={link}
                            className="text-[13px] text-muted hover:text-ink"
                            onClick={() => setOpenMega(null)}
                          />
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
              <a
                href={MEGAS[openMega].promo.href}
                className="group block text-center"
                onClick={() => setOpenMega(null)}
              >
                <div className="relative aspect-[4/5] overflow-hidden bg-wash">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={MEGAS[openMega].promo.image}
                    alt=""
                    className="promobox-media h-full w-full object-contain p-4"
                  />
                </div>
                <p className="text-label mt-4">{MEGAS[openMega].promo.title}</p>
                <p className="mt-1 text-[13px] text-muted">{MEGAS[openMega].promo.dek}</p>
              </a>
            </div>
          </div>
        ) : null}
      </div>

      {drawerOpen ? (
        <div
          id={drawerId}
          className="fixed inset-0 z-50 bg-white lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Site menu"
        >
          <div className="flex items-center justify-between border-b border-line px-4 py-4">
            <BrandLogo />
            <button type="button" className="text-label" onClick={() => setDrawerOpen(false)}>
              Close
            </button>
          </div>
          <nav className="h-[calc(100vh-73px)] overflow-y-auto px-5 py-4">
            <Link
              href="/"
              className="block border-b border-line py-4 text-label"
              onClick={() => setDrawerOpen(false)}
            >
              Home
            </Link>
            {(Object.keys(MEGAS) as MegaKey[]).map((key) => (
              <div key={key} className="border-b border-line">
                <button
                  type="button"
                  className="flex w-full items-center justify-between py-4 text-left text-label"
                  aria-expanded={mobileSection === key}
                  onClick={() =>
                    setMobileSection((current) => (current === key ? null : key))
                  }
                >
                  {MEGAS[key].label}
                  <span aria-hidden>{mobileSection === key ? "–" : "+"}</span>
                </button>
                {mobileSection === key ? (
                  <div className="space-y-6 pb-5">
                    {MEGAS[key].columns.map((column) => (
                      <div key={column.title}>
                        <p className="text-label text-muted">{column.title}</p>
                        <ul className="mt-3">
                          {column.links.map((link) => (
                            <li key={link.label}>
                              <NavAnchor
                                link={link}
                                className="block py-2 text-[14px] text-muted"
                                onClick={() => setDrawerOpen(false)}
                              />
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                ) : null}
              </div>
            ))}
            {DIRECT_NAV.map((link) => (
              <NavAnchor
                key={link.label}
                link={link}
                className="block border-b border-line py-4 text-label"
                onClick={() => setDrawerOpen(false)}
              />
            ))}
            <Link
              href="/contact"
              className="block py-4 text-label"
              onClick={() => setDrawerOpen(false)}
            >
              Contact
            </Link>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
