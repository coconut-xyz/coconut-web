import { FALLBACK_PRODUCTS, type CatalogProduct } from "./catalog";
import { SHOP_URL } from "./site";

type ShopifyJsonProduct = {
  handle: string;
  title: string;
  variants?: { price?: string }[];
  images?: { src?: string }[];
};

type StorefrontProduct = {
  handle: string;
  title: string;
  featuredImage?: { url?: string | null } | null;
  priceRange?: { minVariantPrice?: { amount?: string | null } | null } | null;
};

const STOREFRONT_QUERY = `
  query FeaturedProducts($first: Int!) {
    products(first: $first) {
      edges {
        node {
          handle
          title
          featuredImage { url }
          priceRange { minVariantPrice { amount } }
        }
      }
    }
  }
`;

function formatPrice(value: string | undefined) {
  if (!value) return "";
  const amount = Number(value);
  if (Number.isNaN(amount)) return value;
  return amount.toFixed(2);
}

function mapJsonProduct(product: ShopifyJsonProduct): CatalogProduct | null {
  const image = product.images?.[0]?.src;
  if (!product.handle || !product.title || !image) return null;
  return {
    handle: product.handle,
    title: product.title,
    price: formatPrice(product.variants?.[0]?.price),
    image,
    href: `${SHOP_URL}/products/${product.handle}`,
  };
}

async function fetchStorefrontProducts(
  limit: number,
): Promise<CatalogProduct[] | null> {
  const domain = process.env.SHOPIFY_STORE_DOMAIN;
  const token = process.env.SHOPIFY_STOREFRONT_TOKEN;
  if (!domain || !token) return null;

  const version = process.env.SHOPIFY_STOREFRONT_API_VERSION ?? "2024-10";
  const endpoint = `https://${domain.replace(/^https?:\/\//, "")}/api/${version}/graphql.json`;

  try {
    const response = await fetch(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Shopify-Storefront-Access-Token": token,
      },
      body: JSON.stringify({
        query: STOREFRONT_QUERY,
        variables: { first: limit },
      }),
      next: { revalidate: 3600 },
    });
    if (!response.ok) return null;
    const json = (await response.json()) as {
      data?: { products?: { edges?: { node: StorefrontProduct }[] } };
    };
    const products =
      json.data?.products?.edges
        ?.map(({ node }) => {
          const image = node.featuredImage?.url;
          if (!image) return null;
          return {
            handle: node.handle,
            title: node.title,
            price: formatPrice(node.priceRange?.minVariantPrice?.amount ?? ""),
            image,
            href: `${SHOP_URL}/products/${node.handle}`,
          } satisfies CatalogProduct;
        })
        .filter((product): product is CatalogProduct => Boolean(product)) ?? [];
    return products.length ? products : null;
  } catch {
    return null;
  }
}

async function fetchPublicCatalog(limit: number): Promise<CatalogProduct[] | null> {
  try {
    const response = await fetch(`${SHOP_URL}/products.json?limit=${limit}`, {
      next: { revalidate: 3600 },
    });
    if (!response.ok) return null;
    const json = (await response.json()) as { products?: ShopifyJsonProduct[] };
    const products =
      json.products
        ?.map(mapJsonProduct)
        .filter((product): product is CatalogProduct => Boolean(product)) ?? [];
    return products.length ? products : null;
  } catch {
    return null;
  }
}

export async function getFeaturedProducts(limit = 8): Promise<{
  products: CatalogProduct[];
  source: "storefront" | "catalog" | "fallback";
}> {
  const storefront = await fetchStorefrontProducts(limit);
  if (storefront?.length) {
    return { products: storefront.slice(0, limit), source: "storefront" };
  }

  const catalog = await fetchPublicCatalog(limit);
  if (catalog?.length) {
    return { products: catalog.slice(0, limit), source: "catalog" };
  }

  return { products: FALLBACK_PRODUCTS.slice(0, limit), source: "fallback" };
}
