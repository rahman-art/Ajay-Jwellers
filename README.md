# Ajay Jewellers

This is a [Next.js](https://nextjs.org/) project bootstrapped with [`create-next-app`](https://github.com/vercel/next.js/tree/canary/packages/create-next-app).

## Getting Started

Create the local environment file from the provided template:

```bash
cp env.txt .env.local
```

In Storyblok, open your space's **Settings > Access Tokens**, copy a Content
Delivery API token, and set it in `.env.local`:

```dotenv
STORYBLOK_SPACE_ACCESS_TOKEN=your_preview_or_public_token
```

Use a preview token while developing with draft content or a public token for
published content. Restart the development server whenever `.env.local`
changes.

Without a token, the app still renders, but products and Instagram posts are
empty and a setup warning appears in the server terminal. Add a valid token to
load your store content.

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/basic-features/font-optimization) to automatically optimize and load Inter, a custom Google Font.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js/) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/deployment) for more details.

### Updated storefront

- The ivory/gold storefront includes a searchable, sortable catalog, product pages, saved wishlist, and shopping bag with quantity controls.
- Without `STORYBLOK_SPACE_ACCESS_TOKEN`, `lib/catalog.ts` supplies 16 sample products. These use illustrative photography and sample prices, not verified inventory. When the token is configured, the existing Storyblok catalog is used.
- Wishlist and bag are stored in this browser's local storage. They do not sync between devices.
- Set `PHONE_NUMBER_1` and/or `EMAIL` to enable store contact links. Orders require store confirmation; no payment processor or order backend is connected.
- Motion respects the operating system's reduced-motion setting. Product images require access to `images.unsplash.com`.
