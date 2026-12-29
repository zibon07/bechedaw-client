# Bechedaw.com Client

Bechedaw.com is a community marketplace for pre-owned goods in Bangladesh. It makes second-hand trading safer: an admin approves sellers and listings, payments go through Stripe, and only real buyers can leave reviews.

- **Live site:** https://bechedaw-market.vercel.app
- **Server repository:** https://github.com/zibon07/bechedaw-server

## Screenshots

<img src="docs/screenshots/home.webp" alt="Home page with the hero section and featured listings" width="100%">

| Browse listings | Listing details |
| --- | --- |
| <img src="docs/screenshots/browse.webp" alt="Listings page with filters and sorting" width="100%"> | <img src="docs/screenshots/listing.webp" alt="Listing page with photo, price, Buy Now and seller rating" width="100%"> |

| Admin dashboard | Seller dashboard | Buyer dashboard |
| --- | --- | --- |
| <img src="docs/screenshots/admin-dashboard.webp" alt="Admin overview with platform totals and charts" width="100%"> | <img src="docs/screenshots/seller-dashboard.webp" alt="Seller overview with revenue and order charts" width="100%"> | <img src="docs/screenshots/buyer-dashboard.webp" alt="Buyer overview with recent orders and reviews" width="100%"> |

### On a phone

| Home | Browse | Listing |
| --- | --- | --- |
| <img src="docs/screenshots/mobile-home.webp" alt="Home page on a phone" width="260"> | <img src="docs/screenshots/mobile-browse.webp" alt="Two listings per row on a phone" width="260"> | <img src="docs/screenshots/mobile-listing.webp" alt="Listing page on a phone with a fixed Buy Now bar" width="260"> |

## Test accounts

The [login page](https://bechedaw-market.vercel.app/login) has a one-click button for each demo role.

| Role | Email | Password |
| --- | --- | --- |
| Admin | admin@bechedaw.test | `Bechedaw1545` |
| Seller | seller@bechedaw.test | `Bechedaw1545` |
| Buyer | buyer@bechedaw.test | `Bechedaw1545` |

Test card: `4242 4242 4242 4242`, any future date and any CVC.

### Five-minute tour

1. **Seller:** add a listing. It stays pending.
2. **Admin:** approve it under Listings, and it appears on the site.
3. **Buyer:** open the listing and buy it with the test card.
4. **Seller:** mark the order as shipped under Sales.
5. **Buyer:** mark it as delivered and leave a review.

## Features

- Email and Google login, with a Buy or Sell choice at sign-up
- **JWT authentication:** BetterAuth signs a 15-minute JWT, every protected API request sends it as a Bearer token, and the Express server verifies its signature before checking the role
- Search, filters, sorting and pagination kept in the page address
- Listing details with a photo gallery, seller rating and reviews
- Stripe checkout, payment retry and PDF receipts
- **Buyer dashboard:** orders with a timeline, refund requests, payments, reviews, wishlist, profile and seller application
- **Seller dashboard:** revenue charts, listings, sales, payments and purchases
- **Admin dashboard:** platform charts, users, seller requests, listings, categories, orders, transactions and reviews
- **Bechedaw Assistant:** an AI chat that finds items from the live listings
- **Messages:** private chat between buyer and seller about a listing. New messages are checked every few seconds instead of over a live socket, which suits serverless hosting
- In-app notifications, including an alert when a saved item gets cheaper
- Responsive layout, with loading, empty and error states

## Run locally

Start the [server](https://github.com/zibon07/bechedaw-server) first.

1. `npm install`
2. Copy `.env.example` to `.env.local` and fill in the values
3. `npm run dev`, then open http://localhost:3000

## Deployment

Hosted on Vercel. Every push to `main` is deployed automatically. Set the variables from `.env.example` in the Vercel project, with `BETTER_AUTH_URL` as the site address and `NEXT_PUBLIC_API_URL` as the API address.

## npm packages

next, react, @heroui/react, tailwindcss, better-auth, @better-auth/mongo-adapter, mongodb, swr, recharts, jspdf, motion, lucide-react
