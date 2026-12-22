import { SHOP_URL } from "./site";

export type CatalogProduct = {
  handle: string;
  title: string;
  price: string;
  image: string;
  href: string;
  collection?: string;
};

export const FALLBACK_PRODUCTS: CatalogProduct[] = [
  {
    handle: "track-pants",
    title: "Track Pants",
    price: "45.00",
    image:
      "https://cdn.shopify.com/s/files/1/0823/9133/5111/files/all-over-print-unisex-track-pants-black-front-6b1cb47eb2f1f.png?v=1797043350",
    href: `${SHOP_URL}/products/track-pants`,
    collection: "Pants",
  },
  {
    handle: "unisex-fleece-sweatpants",
    title: "Unisex Fleece Sweatpants",
    price: "40.00",
    image:
      "https://cdn.shopify.com/s/files/1/0823/9133/5111/files/unisex-fleece-sweatpants-black-front-6b0685e0d215a.png?v=1795589610",
    href: `${SHOP_URL}/products/unisex-fleece-sweatpants`,
    collection: "Men",
  },
  {
    handle: "sports-bra",
    title: "Sports Bra",
    price: "35.00",
    image:
      "https://cdn.shopify.com/s/files/1/0823/9133/5111/files/all-over-print-sports-bra-black-front-6b06871e25b8f.jpg?v=1795589924",
    href: `${SHOP_URL}/products/sports-bra`,
    collection: "Women",
  },
  {
    handle: "mens-rash-guard",
    title: "Men's Rash Guard",
    price: "50.00",
    image:
      "https://cdn.shopify.com/s/files/1/0823/9133/5111/files/all-over-print-mens-rash-guard-white-front-6b06850c0fe8a.jpg?v=1795589413",
    href: `${SHOP_URL}/products/mens-rash-guard`,
    collection: "Swimwear",
  },
  {
    handle: "backpack-1",
    title: "Backpack",
    price: "50.00",
    image:
      "https://cdn.shopify.com/s/files/1/0823/9133/5111/files/weekender-bag-white-24x13-front-6b1cbd79ef154.png?v=1797045638",
    href: `${SHOP_URL}/products/backpack-1`,
    collection: "Bags",
  },
  {
    handle: "bucket-hat",
    title: "Bucket Hat",
    price: "30.00",
    image:
      "https://cdn.shopify.com/s/files/1/0823/9133/5111/files/bucket-hat-i-big-accessories-bx003-black-front-6b1cb840c5328.png?v=1797044296",
    href: `${SHOP_URL}/products/bucket-hat`,
    collection: "Accessories",
  },
  {
    handle: "polo-shirt",
    title: "Polo Shirt",
    price: "25.00",
    image:
      "https://cdn.shopify.com/s/files/1/0823/9133/5111/files/unisex-pique-polo-shirt-black-front-6b1cb2cc32a81.png?v=1797042905",
    href: `${SHOP_URL}/products/polo-shirt`,
    collection: "T-Shirts",
  },
  {
    handle: "hawaii-story-kids-t-shirt",
    title: "Hawaii Story Kids T-shirt",
    price: "34.00",
    image:
      "https://cdn.shopify.com/s/files/1/0823/9133/5111/files/hawaii-story-kids-black-1.png?v=1795593194",
    href: `${SHOP_URL}/products/hawaii-story-kids-t-shirt`,
    collection: "Kids & Youth",
  },
];

export const SHOP_EDIT = [
  {
    title: "Men",
    href: `${SHOP_URL}/collections/men`,
    image:
      "https://cdn.shopify.com/s/files/1/0823/9133/5111/files/unisex-pique-polo-shirt-black-front-6b1cb2cc32a81.png?v=1797042905",
  },
  {
    title: "Women",
    href: `${SHOP_URL}/collections/women`,
    image:
      "https://cdn.shopify.com/s/files/1/0823/9133/5111/files/all-over-print-sports-bra-black-front-6b06871e25b8f.jpg?v=1795589924",
  },
  {
    title: "Kids & Youth",
    href: `${SHOP_URL}/collections/youth`,
    image:
      "https://cdn.shopify.com/s/files/1/0823/9133/5111/files/hawaii-story-kids-black-1.png?v=1795593194",
  },
  {
    title: "Swimwear",
    href: `${SHOP_URL}/collections/swimwear`,
    image:
      "https://cdn.shopify.com/s/files/1/0823/9133/5111/files/all-over-print-mens-rash-guard-white-front-6b06850c0fe8a.jpg?v=1795589413",
  },
  {
    title: "Tech & Gadgets",
    href: `${SHOP_URL}/collections/tech-and-gadgets`,
    image:
      "https://cdn.shopify.com/s/files/1/0823/9133/5111/files/magsafe-tough-case-for-iphone-matte-iphone-17-pro-front-6b050247ee4e6.png?v=1795490384",
  },
  {
    title: "Beauty",
    href: `${SHOP_URL}/collections/beauty`,
    image:
      "https://cdn.shopify.com/s/files/1/0823/9133/5111/files/39782-BLNK-SS-05-06-BWSH.webp?v=1795629715",
  },
] as const;
