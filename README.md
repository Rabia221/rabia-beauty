# Rabia Beauty — Luxury Makeup E-commerce

Production-oriented Next.js 15, TypeScript, MongoDB and Stripe-ready makeup storefront with responsive customer and ERP-style admin experiences.

## Included
- Luxury responsive storefront and animated 3D-style hero
- 20 MongoDB seed products with shades, SKU, stock and SEO fields
- Product search/category filters, product detail, persisted Zustand cart
- Checkout API with server-side price/stock verification and COD flow
- NextAuth credentials login, registration and role-ready user model
- Admin dashboard, products table, banner/order/catalog module shells
- MongoDB models for products, users, orders, banners, coupons and reviews
- Sitemap, robots, metadata, responsive navigation and `.env.example`

## Setup
1. Rotate any credentials previously shared publicly.
2. Copy `.env.example` to `.env.local` and add fresh private values.
3. Run `npm install`.
4. Run `npm run seed` to add 20 products and 3 banners.
5. Run `npm run dev`.

## Admin
Set `SEED_ADMIN_PASSWORD` before `npm run seed`. Admin email is `rabia.shaffeq8899@gmail.com`.

## Security note
Do not commit `.env.local`. The source ZIP intentionally contains no MongoDB password or Stripe secret.

## Stripe
The project contains Stripe-ready environment fields. For a deployed card flow, add a Payment Intent endpoint and webhook using fresh test keys. COD checkout works through `/api/checkout` after MongoDB setup.

## Local images
Cloudinary is intentionally not used. Demo images are in `public/images`. For persistent runtime admin uploads on Vercel, connect Vercel Blob or another object store later.
