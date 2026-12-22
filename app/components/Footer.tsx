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
    <footer className="bg-ink text-white">
      <div className="border-b border-white/10 px-5 py-14 md:px-8">
        <NewsletterForm />
      </div>

      <div className="mx-auto grid max-w-[1400px] gap-10 px-5 py-12 md:grid-cols-2 md:px-8 lg:grid-cols-4">
        <div>
          <p className="text-label">Shop</p>
          <ul className="mt-5 space-y-2">
            <li>
              <Link href="/shop" className="text-[13px] text-white/60 hover:text-white">
                Shop hub
              </Link>
            </li>
            {SHOP_COLLECTIONS.slice(0, 8).map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  className="text-[13px] text-white/60 hover:text-white"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="text-label">Services</p>
          <ul className="mt-5 space-y-2">
            {SERVICES.map((service) => (
              <li key={service.slug}>
                <Link
                  href={`/services/${service.slug}`}
                  className="text-[13px] text-white/60 hover:text-white"
                >
                  {service.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="text-label">Company</p>
          <ul className="mt-5 space-y-2">
            {COMPANY_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-[13px] text-white/60 hover:text-white"
                >
                  {link.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/privacy" className="text-[13px] text-white/60 hover:text-white">
                Privacy
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <p className="text-label">Contact</p>
          <ul className="mt-5 space-y-3 text-[13px] text-white/75">
            <li>
              <a href={CONTACT.tollFreeHref} className="hover:text-white">
                {CONTACT.tollFree}
              </a>
              <span className="block text-white/55">Toll-free</span>
            </li>
            <li>
              <a href={CONTACT.localHref} className="hover:text-white">
                {CONTACT.local}
              </a>
              <span className="block text-white/55">Local</span>
            </li>
            <li>
              <a href={CONTACT.directHref} className="hover:text-white">
                {CONTACT.direct}
              </a>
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

      <div className="border-t border-white/10 px-5 py-5 text-center text-[12px] tracking-wide text-white/50 md:px-8">
        {COPYRIGHT}
      </div>
    </footer>
  );
}
