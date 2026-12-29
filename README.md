# Bechedaw.com Client

Bechedaw.com is a community marketplace for pre-owned goods in Bangladesh. It makes second-hand trading safer: an admin approves sellers and listings, payments go through Stripe, and only real buyers can leave reviews.

- **Live site:** added after deployment
- **Server repository:** https://github.com/zibon07/bechedaw-server

## Test accounts

| Role | Email |
| --- | --- |
| Admin | admin@bechedaw.test |
| Seller | seller@bechedaw.test |
| Buyer | buyer@bechedaw.test |

Test card: `4242 4242 4242 4242`, any future date and any CVC.

## Features

- Email and Google login, with a Buy or Sell choice at sign-up
- Search, filters, sorting and pagination kept in the page address
- Listing details with a photo gallery, seller rating and reviews
- Stripe checkout, payment retry and PDF receipts
- **Buyer dashboard:** orders with a timeline, refund requests, payments, reviews, wishlist, profile and seller application
- **Seller dashboard:** revenue charts, listings, sales, payments and purchases
- **Admin dashboard:** platform charts, users, seller requests, listings, categories, orders, transactions and reviews
- **Bechedaw Assistant:** an AI chat that finds items from the live listings
- In-app notifications
- Responsive layout, with loading, empty and error states

## Run locally

Start the [server](https://github.com/zibon07/bechedaw-server) first.

1. `npm install`
2. Copy `.env.example` to `.env.local` and fill in the values
3. `npm run dev`, then open http://localhost:3000

## npm packages

next, react, @heroui/react, tailwindcss, better-auth, @better-auth/mongo-adapter, mongodb, swr, recharts, jspdf, motion, lucide-react
