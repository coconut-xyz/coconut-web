import Image from "next/image";
import Link from "next/link";
import { NewsletterForm } from "@/app/components/NewsletterForm";
import {
  COMPANY_LINKS,
  CONTACT,
  COPYRIGHT,
  SERVICES,
  SHOP_COLLECTIONS,
  SHOP_URL,
} from "@/app/lib/site";

export function Footer() {
  return (
    <footer className="bg-black text-white">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 md:grid-cols-2 md:px-8 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Image
            src="/icons/coconut-icon-white.png"
            alt=""
            width={56}
            height={56}
            className="h-12 w-12 object-contain"
          />
          <div className="mt-8">
            <NewsletterForm />
          </div>
        </div>

        <div className="lg:col-span-2">
          <p className="text-label">Shop</p>
          <ul className="mt-5 space-y-2.5">
            <li>
              <Link href="/shop" className="text-sm text-white/80 hover:text-white">
                Shop hub
              </Link>
            </li>
            {SHOP_COLLECTIONS.slice(0, 8).map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  className="text-sm text-white/80 hover:text-white"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-2">
          <p className="text-label">Services</p>
          <ul className="mt-5 space-y-2.5">
            {SERVICES.map((service) => (
              <li key={service.slug}>
                <Link
                  href={`/services/${service.slug}`}
                  className="text-sm text-white/80 hover:text-white"
                >
                  {service.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-2">
          <p className="text-label">Company</p>
          <ul className="mt-5 space-y-2.5">
            {COMPANY_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-sm text-white/80 hover:text-white"
                >
                  {link.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/privacy" className="text-sm text-white/80 hover:text-white">
                Privacy
              </Link>
            </li>
          </ul>
        </div>

        <div className="lg:col-span-2">
          <p className="text-label">Contact</p>
          <ul className="mt-5 space-y-2.5 text-sm text-white/80">
            <li>
              <a href={CONTACT.tollFreeHref} className="hover:text-white">
                {CONTACT.tollFree}
              </a>
              <span className="block text-white/60">Toll-free</span>
            </li>
            <li>
              <a href={CONTACT.localHref} className="hover:text-white">
                {CONTACT.local}
              </a>
              <span className="block text-white/60">Local</span>
            </li>
            <li>
              <a href={`mailto:${CONTACT.info}`} className="hover:text-white">
                {CONTACT.info}
              </a>
            </li>
            <li>
              <a
                href={SHOP_URL}
                className="hover:text-white"
                target="_blank"
                rel="noopener noreferrer"
              >
                shop.coc0nut.com
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10 px-5 py-6 text-center text-xs tracking-wide text-white/70 md:px-8">
        {COPYRIGHT}
      </div>
    </footer>
  );
}
