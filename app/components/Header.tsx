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

const MEGAS: Record<MegaKey, { label: string; href: string; columns: MegaColumn[] }> =
  {
    shop: { label: "Shop", href: "/shop", columns: SHOP_MEGA },
    services: { label: "Services", href: "/services", columns: SERVICES_MEGA },
    company: { label: "Company", href: "/company", columns: COMPANY_MEGA },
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
    <header className="sticky top-0 z-50 bg-white">
      {announcementOpen ? (
        <div className="relative bg-black px-10 py-2.5 text-center text-white">
          <p className="text-[11px] font-medium uppercase leading-relaxed tracking-[0.14em] md:text-xs">
            Free local delivery on purchases over $75
            <span className="mx-2 text-white/40">·</span>
            Use code Kamaaina
            <span className="mx-2 hidden text-white/40 sm:inline">·</span>
            <a
              href={`${SHOP_URL}/collections/all`}
              className="mt-1 block underline underline-offset-2 sm:mt-0 sm:inline"
              target="_blank"
              rel="noopener noreferrer"
            >
              Shop the Coconut collection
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

      <div className="border-b border-black/10">
        <div className="relative mx-auto flex max-w-7xl items-center justify-between px-4 py-4 md:px-8">
          <button
            type="button"
            className="flex h-10 w-10 items-center justify-center lg:hidden"
            aria-expanded={drawerOpen}
            aria-controls={drawerId}
            aria-label={drawerOpen ? "Close menu" : "Open menu"}
            onClick={() => setDrawerOpen((value) => !value)}
          >
            <span className="sr-only">Menu</span>
            <span className="flex flex-col gap-1.5">
              <span className="block h-px w-5 bg-black" />
              <span className="block h-px w-5 bg-black" />
              <span className="block h-px w-5 bg-black" />
            </span>
          </button>

          <div className="absolute left-1/2 -translate-x-1/2 lg:static lg:translate-x-0">
            <BrandLogo priority />
          </div>

          <div className="hidden items-center gap-5 text-label lg:flex">
            <Link href="/membership" className="hover:underline">
              Membership
            </Link>
            <a
              href={SHOP_URL}
              className="hover:underline"
              target="_blank"
              rel="noopener noreferrer"
            >
              Shop
            </a>
          </div>

          <Link href="/contact" className="text-label lg:hidden">
            Contact
          </Link>
        </div>

        <nav
          className="relative hidden border-t border-black/10 lg:block"
          onMouseLeave={() => setOpenMega(null)}
        >
          <ul className="mx-auto flex max-w-7xl items-center justify-center gap-8 px-8 py-3">
            <li>
              <Link href="/" className="text-label hover:underline">
                Home
              </Link>
            </li>
            {(Object.keys(MEGAS) as MegaKey[]).map((key) => (
              <li
                key={key}
                onMouseEnter={() => setOpenMega(key)}
              >
                <Link
                  href={MEGAS[key].href}
                  className={cn(
                    "text-label hover:underline",
                    openMega === key && "underline",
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
                <NavAnchor link={link} className="text-label hover:underline" />
              </li>
            ))}
          </ul>

          {openMega ? (
            <div className="absolute inset-x-0 top-full border-b border-black/10 bg-white shadow-[0_24px_40px_rgba(0,0,0,0.06)]">
              <div className="mx-auto grid max-w-7xl grid-cols-4 gap-10 px-8 py-10">
                {MEGAS[openMega].columns.map((column) => (
                  <div key={column.title}>
                    <p className="text-label text-black/45">{column.title}</p>
                    <ul className="mt-4 space-y-2.5">
                      {column.links.map((link) => (
                        <li key={link.label}>
                          <NavAnchor
                            link={link}
                            className="text-sm text-black/80 hover:text-black hover:underline"
                            onClick={() => setOpenMega(null)}
                          />
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
                <div className="border-l border-black/10 pl-10">
                  <p className="text-label text-black/45">Coconut</p>
                  <p className="mt-4 max-w-xs text-sm leading-relaxed text-black/70">
                    Lifestyle, commerce, and technology from Honolulu. Shop the
                    label, then move through pay, wireless, music, and TV.
                  </p>
                  <Link
                    href={MEGAS[openMega].href}
                    className="mt-6 inline-block text-label underline underline-offset-4"
                    onClick={() => setOpenMega(null)}
                  >
                    View {MEGAS[openMega].label}
                  </Link>
                </div>
              </div>
            </div>
          ) : null}
        </nav>
      </div>

      {drawerOpen ? (
        <div
          id={drawerId}
          className="fixed inset-0 z-50 bg-white lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Site menu"
        >
          <div className="flex items-center justify-between border-b border-black/10 px-4 py-4">
            <BrandLogo />
            <button
              type="button"
              className="text-label"
              onClick={() => setDrawerOpen(false)}
            >
              Close
            </button>
          </div>
          <nav className="h-[calc(100vh-73px)] overflow-y-auto px-5 py-6">
            <Link
              href="/"
              className="block border-b border-black/10 py-4 text-label"
              onClick={() => setDrawerOpen(false)}
            >
              Home
            </Link>
            {(Object.keys(MEGAS) as MegaKey[]).map((key) => (
              <div key={key} className="border-b border-black/10">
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
                        <p className="text-label text-black/40">{column.title}</p>
                        <ul className="mt-3 space-y-2">
                          {column.links.map((link) => (
                            <li key={link.label}>
                              <NavAnchor
                                link={link}
                                className="block py-2 text-base text-black/80"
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
                className="block border-b border-black/10 py-4 text-label"
                onClick={() => setDrawerOpen(false)}
              />
            ))}
            <Link
              href="/membership"
              className="block border-b border-black/10 py-4 text-label"
              onClick={() => setDrawerOpen(false)}
            >
              Membership
            </Link>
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
