# coconut-web

Corporate website for [Coconut, LLC](https://coc0nut.com).

The retail shop lives at [shop.coc0nut.com](https://shop.coc0nut.com). This repository is the company hub: brand, services, membership, newsroom, and contact.

**Design system:** Helvetica, black and white, editorial spacing.  
See [`docs/design-system.md`](./docs/design-system.md).

## Stack

- Next.js (App Router)
- TypeScript
- Tailwind CSS v4
- Optional Shopify Storefront API for live shop products

## Pages

- `/` — corporate homepage
- `/company` — about Coconut, Hawaii roots, ecosystem
- `/mission` — brand and mission
- `/newsroom` — company news
- `/membership` — membership
- `/contact` — phones and emails
- `/shop` — shop hub linking to live collections
- `/services` and `/services/[slug]` — Pay, Wireless, Music, TV, Food, Travel, News, App, AI
- `/privacy` — corporate privacy policy

## Local

```bash
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000).

## Shopify products (optional)

The shop showcase loads live products when possible:

1. Shopify Storefront API, if `SHOPIFY_STORE_DOMAIN` and `SHOPIFY_STOREFRONT_TOKEN` are set
2. The public Coconut catalog at `https://shop.coc0nut.com/products.json`
3. A built-in set of real Coconut products

Copy `.env.example` to `.env.local` to enable the Storefront API. Builds and runtime succeed with no environment variables.

## Deploy on Vercel

1. Import `coconut-xyz/coconut-web` into Vercel.
2. Framework preset: Next.js. Install command: `pnpm install`. Build command: `pnpm build`.
3. Optional: add the Shopify variables from `.env.example`.
4. Attach the domain `coc0nut.com` when ready.

## Related

- Shop: [shop.coc0nut.com](https://shop.coc0nut.com)
- Music: [music.coc0nut.com](https://music.coc0nut.com)
- TV: [tv.coc0nut.com](https://tv.coc0nut.com)
- Explore: [explore.coc0nut.com](https://explore.coc0nut.com)
- Internal ops: [`coconut-xyz/back-office`](https://github.com/coconut-xyz/back-office)
