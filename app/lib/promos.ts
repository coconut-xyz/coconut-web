import { SHOP_URL } from "./site";

export const SHOP_PROMOS = [
  {
    title: "Shop all",
    kicker: "The collection",
    href: `${SHOP_URL}/collections/all`,
    image: "/brand/legacy-palm.jpg",
    cta: "Shop now",
    external: true,
  },
  {
    title: "Men",
    kicker: "Apparel",
    href: `${SHOP_URL}/collections/men`,
    image:
      "https://cdn.shopify.com/s/files/1/0823/9133/5111/files/unisex-pique-polo-shirt-black-front-6b1cb2cc32a81.png?v=1797042905",
    cta: "Shop men",
    external: true,
  },
  {
    title: "Women",
    kicker: "Apparel",
    href: `${SHOP_URL}/collections/women`,
    image:
      "https://cdn.shopify.com/s/files/1/0823/9133/5111/files/all-over-print-sports-bra-black-front-6b06871e25b8f.jpg?v=1795589924",
    cta: "Shop women",
    external: true,
  },
  {
    title: "Kids & Youth",
    kicker: "Family",
    href: `${SHOP_URL}/collections/youth`,
    image:
      "https://cdn.shopify.com/s/files/1/0823/9133/5111/files/hawaii-story-kids-black-1.png?v=1795593194",
    cta: "Shop kids",
    external: true,
  },
  {
    title: "Swimwear",
    kicker: "Water",
    href: `${SHOP_URL}/collections/swimwear`,
    image:
      "https://cdn.shopify.com/s/files/1/0823/9133/5111/files/all-over-print-mens-rash-guard-white-front-6b06850c0fe8a.jpg?v=1795589413",
    cta: "Shop swim",
    external: true,
  },
  {
    title: "Beauty",
    kicker: "Care",
    href: `${SHOP_URL}/collections/beauty`,
    image:
      "https://cdn.shopify.com/s/files/1/0823/9133/5111/files/39782-BLNK-SS-05-06-BWSH.webp?v=1795629715",
    cta: "Shop beauty",
    external: true,
  },
] as const;

export const SERVICE_PROMOS = [
  {
    slug: "pay",
    title: "Pay",
    kicker: "Coconut Pay",
    image: "/brand/legacy-palm.jpg",
  },
  {
    slug: "wireless",
    title: "Wireless",
    kicker: "Stay connected",
    image:
      "https://cdn.shopify.com/s/files/1/0823/9133/5111/files/magsafe-tough-case-for-iphone-matte-iphone-17-pro-front-6b050247ee4e6.png?v=1795490384",
  },
  {
    slug: "music",
    title: "Music",
    kicker: "Listen",
    image:
      "https://cdn.shopify.com/s/files/1/0823/9133/5111/files/hawaii-story-ls-black-1.png?v=1795592952",
  },
  {
    slug: "tv",
    title: "TV",
    kicker: "Watch",
    image:
      "https://cdn.shopify.com/s/files/1/0823/9133/5111/files/hawaii-story-kids-black-1.png?v=1795593194",
  },
  {
    slug: "food",
    title: "Food",
    kicker: "Pantry",
    image:
      "https://cdn.shopify.com/s/files/1/0823/9133/5111/files/CadiaCoconutMilkOrgA-648143.png?v=1795639293",
  },
  {
    slug: "travel",
    title: "Travel",
    kicker: "Explore",
    image: "/brand/legacy-palm.jpg",
  },
  {
    slug: "news",
    title: "News",
    kicker: "Newsroom",
    image:
      "https://cdn.shopify.com/s/files/1/0823/9133/5111/files/unisex-34-sleeve-raglan-shirt-black-white-front-6b05039c784df.png?v=1795490729",
  },
  {
    slug: "app",
    title: "App",
    kicker: "Pocket Coconut",
    image: "/brand/legacy-palm.jpg",
  },
  {
    slug: "ai",
    title: "AI",
    kicker: "Studio",
    image:
      "https://cdn.shopify.com/s/files/1/0823/9133/5111/files/bucket-hat-i-big-accessories-bx003-black-front-6b1cb840c5328.png?v=1797044296",
  },
] as const;
