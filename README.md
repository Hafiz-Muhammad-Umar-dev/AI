# IMPRESSION — Next.js storefront

Next.js 16 (App Router) + React 19 + TypeScript. No UI framework; all styling is in `src/app/globals.css`.

## Run
```bash
npm install
cp .env.example .env.local   # set the real WhatsApp number
npm run dev                  # http://localhost:3000
npm run build && npm start   # production
```

## Pages
`/` home · `/new-arrivals` · `/categories` · `/brands` · `/product/[slug]` · `/wishlist` · `/checkout` · `/track-order` · `/account` · `/our-story` · `/contact` · `/terms` · `/privacy`
Plus: cart drawer, search overlay, size-guide modal, floating WhatsApp button.

## Where to edit
- Products, categories, brands, size chart: `src/lib/data.ts`
- WhatsApp number, free-delivery threshold, delivery fee, promo codes: `src/lib/config.ts` / `.env.local`
- Product photos: replace files in `public/images/` (current ones are cropped from design screenshots — placeholders)

## Not included yet (needs backend)
Cart, wishlist and orders are stored in the browser (localStorage). Checkout saves the order locally and the tracking page reads it back; there is no payment gateway, database, email, or real login. Card / Apple Pay / Tabby options place the order and expect a payment link to be sent via WhatsApp. `/terms` and `/privacy` are placeholders.
