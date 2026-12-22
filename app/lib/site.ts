export const SHOP_URL = "https://shop.coc0nut.com";
export const MUSIC_URL = "https://music.coc0nut.com";
export const TV_URL = "https://tv.coc0nut.com";
export const EXPLORE_URL = "https://explore.coc0nut.com";
export const WIRELESS_SHOP_URL = `${SHOP_URL}/collections/coconut-wireless`;
export const PRIVACY_SHOP_URL = `${SHOP_URL}/policies/privacy-policy`;

export const CONTACT = {
  tollFree: "1-888-402-1945",
  tollFreeHref: "tel:+18884021945",
  local: "1-808-563-4675",
  localHref: "tel:+18085634675",
  direct: "+1 (945) 212-2378",
  directHref: "tel:+19452122378",
  info: "info@coc0nut.com",
  sales: "sales@coc0nut.com",
  membership: "membership@coc0nut.com",
  legal: "legal@coc0nut.com",
  support: "support@coc0nut.com",
} as const;

export const COPYRIGHT =
  "Copyright © 2026 by Coconut, LLC. All rights reserved.";

export type NavLink = {
  label: string;
  href: string;
  external?: boolean;
};

export type MegaColumn = {
  title: string;
  links: NavLink[];
};

export const SHOP_COLLECTIONS: NavLink[] = [
  { label: "Shop All", href: `${SHOP_URL}/collections/all`, external: true },
  { label: "Men", href: `${SHOP_URL}/collections/men`, external: true },
  { label: "Women", href: `${SHOP_URL}/collections/women`, external: true },
  { label: "Kids & Youth", href: `${SHOP_URL}/collections/youth`, external: true },
  {
    label: "Tech & Gadgets",
    href: `${SHOP_URL}/collections/tech-and-gadgets`,
    external: true,
  },
  { label: "T-Shirts", href: `${SHOP_URL}/collections/t-shirts`, external: true },
  { label: "Hoodies", href: `${SHOP_URL}/collections/hoodies`, external: true },
  { label: "Pants", href: `${SHOP_URL}/collections/pants`, external: true },
  { label: "Swimwear", href: `${SHOP_URL}/collections/swimwear`, external: true },
  { label: "Shoes", href: `${SHOP_URL}/collections/shoes`, external: true },
  { label: "Bags", href: `${SHOP_URL}/collections/bags`, external: true },
  {
    label: "Accessories",
    href: `${SHOP_URL}/collections/accessories`,
    external: true,
  },
  { label: "Beauty", href: `${SHOP_URL}/collections/beauty`, external: true },
  {
    label: "Phone Cases",
    href: `${SHOP_URL}/collections/phone-cases`,
    external: true,
  },
  { label: "Sale", href: `${SHOP_URL}/collections/sale`, external: true },
];

export const SHOP_MEGA: MegaColumn[] = [
  {
    title: "Shop by department",
    links: [
      { label: "Shop All", href: `${SHOP_URL}/collections/all`, external: true },
      { label: "Men", href: `${SHOP_URL}/collections/men`, external: true },
      { label: "Women", href: `${SHOP_URL}/collections/women`, external: true },
      {
        label: "Kids & Youth",
        href: `${SHOP_URL}/collections/youth`,
        external: true,
      },
      {
        label: "Tech & Gadgets",
        href: `${SHOP_URL}/collections/tech-and-gadgets`,
        external: true,
      },
      { label: "Sale", href: `${SHOP_URL}/collections/sale`, external: true },
    ],
  },
  {
    title: "Apparel & footwear",
    links: [
      {
        label: "T-Shirts",
        href: `${SHOP_URL}/collections/t-shirts`,
        external: true,
      },
      {
        label: "Hoodies",
        href: `${SHOP_URL}/collections/hoodies`,
        external: true,
      },
      { label: "Pants", href: `${SHOP_URL}/collections/pants`, external: true },
      {
        label: "Swimwear",
        href: `${SHOP_URL}/collections/swimwear`,
        external: true,
      },
      { label: "Shoes", href: `${SHOP_URL}/collections/shoes`, external: true },
    ],
  },
  {
    title: "Accessories & care",
    links: [
      { label: "Bags", href: `${SHOP_URL}/collections/bags`, external: true },
      {
        label: "Accessories",
        href: `${SHOP_URL}/collections/accessories`,
        external: true,
      },
      { label: "Beauty", href: `${SHOP_URL}/collections/beauty`, external: true },
      {
        label: "Phone Cases",
        href: `${SHOP_URL}/collections/phone-cases`,
        external: true,
      },
      { label: "Visit the shop", href: SHOP_URL, external: true },
    ],
  },
];

export const SERVICES = [
  {
    slug: "pay",
    name: "Pay",
    kicker: "Coconut Pay",
    summary:
      "One Coconut account for sending, receiving, saving, and spending — with a considered set of card finishes.",
    body: "Coconut Pay is the money layer of the Coconut ecosystem. Members use one account to move funds, keep a balance, and pay in the shop and across Coconut services. The experience is built to stay quiet and direct: clear balances, simple transfers, and card finishes that feel like part of the brand rather than a bank portal.",
    points: [
      "One account for send, receive, save, and spend",
      "Card finishes designed as Coconut objects, not generic plastic",
      "Built to sit beside membership, wireless, and shop checkout",
    ],
    cta: { label: "Contact membership", href: "/membership" },
  },
  {
    slug: "wireless",
    name: "Wireless",
    kicker: "Coconut Wireless",
    summary:
      "Nationwide 5G on the phone you already own. Coconut acquired coconutwireless.net to keep people connected.",
    body: "Coconut Wireless brings talk, text, and data onto the same brand family as shop, pay, and membership. In November 2026 Coconut acquired coconutwireless.net. Plans are built around the phone already in your pocket — no store visit required to get started — with devices, cases, and accessories available in the Coconut shop.",
    points: [
      "5G nationwide coverage on your existing phone",
      "No long-term contracts",
      "Devices and cases live in Tech & Gadgets",
    ],
    cta: {
      label: "Shop Coconut Wireless",
      href: WIRELESS_SHOP_URL,
      external: true,
    },
    secondaryCta: {
      label: "Tech & Gadgets",
      href: `${SHOP_URL}/collections/tech-and-gadgets`,
      external: true,
    },
  },
  {
    slug: "music",
    name: "Music",
    kicker: "Coconut Music",
    summary:
      "Listen to Coconut Music — releases, playlists, and the sound of the label.",
    body: "Coconut Music is the audio home of the brand. Open the player for current releases and the catalog that sits next to Coconut TV, shop drops, and the newsroom. Music is part of how Coconut shows up in culture, not a side project.",
    points: [
      "Dedicated listening at music.coc0nut.com",
      "Tied to Coconut TV sessions and brand films",
      "A home for artists in the Coconut circle",
    ],
    cta: { label: "Open Coconut Music", href: MUSIC_URL, external: true },
  },
  {
    slug: "tv",
    name: "TV",
    kicker: "Coconut TV",
    summary:
      "Original video from Coconut: news, interviews, music, fitness, culture, and lifestyle.",
    body: "Coconut TV is the brand’s streaming home. Watch from a phone, computer, or television without a traditional provider. Membership is $4.99 a month after a 30-day free trial. The slate covers breaking news, exclusive interviews, and original videos on emerging talent, community stories, and wellness.",
    points: [
      "Watch on phone, computer, or television",
      "$4.99 a month after a 30-day free trial",
      "Original Coconut programming, not a generic catalog dump",
    ],
    cta: { label: "Watch Coconut TV", href: TV_URL, external: true },
  },
  {
    slug: "food",
    name: "Food",
    kicker: "Coconut Food",
    summary:
      "Pantry staples and everyday goods from the Coconut shop, including organic coconut milk and island-minded provisions.",
    body: "Coconut Food starts in the pantry. The shop carries everyday goods — coconut milk, kitchen staples, and provisions meant to sit next to apparel rather than in a separate grocery brand. Food is part of the same daily rhythm as swimwear, wireless, and travel: useful, well chosen, and easy to reorder.",
    points: [
      "Pantry collection on the Coconut shop",
      "Everyday goods with the same black-and-white presentation",
      "Built for repeat orders, not a one-off gift shop",
    ],
    cta: {
      label: "Shop the pantry",
      href: `${SHOP_URL}/collections/pantry`,
      external: true,
    },
  },
  {
    slug: "travel",
    name: "Travel",
    kicker: "Coconut Travel",
    summary:
      "Flights, stays, and the start of a trip — planned from Coconut Explore.",
    body: "Coconut Travel lives on Explore. Search flights, sketch an itinerary, and keep the trip next to the rest of the Coconut account. Hawaii is the origin point; the product is built for people who move between islands, coasts, and cities without wanting a different login for every leg.",
    points: [
      "Flight search on explore.coc0nut.com",
      "Itineraries that sit beside membership and pay",
      "An island starting point with a global map",
    ],
    cta: { label: "Open Explore", href: EXPLORE_URL, external: true },
  },
  {
    slug: "news",
    name: "News",
    kicker: "Coconut News",
    summary:
      "Dispatches from the Coconut desk: company news, wireless, culture, and the shop floor.",
    body: "Coconut News is the newsroom for the company and the culture around it. Stories cover acquisitions, product, and the daily life of the brand. The newsroom on this site is the corporate record; the shop journal carries product and community posts.",
    points: [
      "Corporate newsroom at coc0nut.com/newsroom",
      "Shop journal for collection and community stories",
      "A single desk for company announcements",
    ],
    cta: { label: "Visit the newsroom", href: "/newsroom" },
    secondaryCta: {
      label: "Shop journal",
      href: `${SHOP_URL}/blogs/news`,
      external: true,
    },
  },
  {
    slug: "app",
    name: "App",
    kicker: "Coconut App",
    summary:
      "The Coconut app is the pocket version of membership, pay, wireless, shop, and media.",
    body: "The Coconut app gathers the ecosystem into one place: account, pay, wireless, shop, music, and TV. Download destinations will be posted here as store listings go live. Until then, membership services can help with account questions, and the shop remains available on the web.",
    points: [
      "One account across Coconut services",
      "Shop, pay, and media in a single pocket surface",
      "Membership desk for account questions",
    ],
    cta: { label: "Membership services", href: "/membership" },
  },
  {
    slug: "ai",
    name: "AI",
    kicker: "Coconut AI",
    summary:
      "Coconut AI Studio helps members and teams work across shop, media, and service with less friction.",
    body: "Coconut AI is the studio layer of the company: tools that help write, find, and operate across the Coconut catalog and services. It is built for practical work — product questions, trip planning, account help — and kept in the same black-and-white system as the rest of the brand.",
    points: [
      "Assistance across shop, travel, and account questions",
      "A studio, not a separate consumer gadget brand",
      "Same Coconut account as pay, wireless, and membership",
    ],
    cta: { label: "Contact Coconut", href: "/contact" },
  },
] as const;

export type Service = (typeof SERVICES)[number];

export const SERVICES_MEGA: MegaColumn[] = [
  {
    title: "Money & connection",
    links: [
      { label: "Pay", href: "/services/pay" },
      { label: "Wireless", href: "/services/wireless" },
      { label: "App", href: "/services/app" },
    ],
  },
  {
    title: "Media & culture",
    links: [
      { label: "Music", href: "/services/music" },
      { label: "TV", href: "/services/tv" },
      { label: "News", href: "/services/news" },
      { label: "AI", href: "/services/ai" },
    ],
  },
  {
    title: "Daily life",
    links: [
      { label: "Food", href: "/services/food" },
      { label: "Travel", href: "/services/travel" },
      { label: "All services", href: "/services" },
    ],
  },
];

export const COMPANY_LINKS: NavLink[] = [
  { label: "About Coconut", href: "/company" },
  { label: "Brand & Mission", href: "/mission" },
  { label: "Newsroom", href: "/newsroom" },
  { label: "Membership", href: "/membership" },
  { label: "Contact", href: "/contact" },
];

export const COMPANY_MEGA: MegaColumn[] = [
  {
    title: "Company",
    links: [
      { label: "About Coconut", href: "/company" },
      { label: "Brand & Mission", href: "/mission" },
      { label: "Newsroom", href: "/newsroom" },
    ],
  },
  {
    title: "Membership",
    links: [
      { label: "Membership", href: "/membership" },
      { label: "Contact", href: "/contact" },
      { label: "Privacy", href: "/privacy" },
    ],
  },
  {
    title: "Ecosystem",
    links: [
      { label: "Shop", href: "/shop" },
      { label: "Services", href: "/services" },
      { label: "Coconut shop", href: SHOP_URL, external: true },
    ],
  },
];

export const DIRECT_NAV: NavLink[] = [
  { label: "Music", href: MUSIC_URL, external: true },
  { label: "TV", href: TV_URL, external: true },
  { label: "#Explore", href: EXPLORE_URL, external: true },
];

export const NEWSROOM_STORIES = [
  {
    slug: "coconut-acquires-coconut-wireless",
    date: "November 25, 2026",
    title: "Coconut acquires coconutwireless.net",
    dek: "Coconut Wireless joins the company so members can connect with friends, family, and loved ones on one brand.",
    href: `${SHOP_URL}/blogs/news/the-best-rated-way-to-connect-w-friends-family-and-loved-ones`,
    external: true,
  },
  {
    slug: "corporate-site-opens",
    date: "December 22, 2026",
    title: "Coconut opens its corporate home at coc0nut.com",
    dek: "The company site now holds the Coconut story, services, membership, and a direct path into the shop.",
    href: "/company",
    external: false,
  },
  {
    slug: "tv-membership",
    date: "December 2026",
    title: "Coconut TV membership: $4.99 a month after a 30-day trial",
    dek: "Original Coconut programming streams on phone, computer, and television without a traditional provider.",
    href: "/services/tv",
    external: false,
  },
] as const;

export function getService(slug: string) {
  return SERVICES.find((service) => service.slug === slug);
}
