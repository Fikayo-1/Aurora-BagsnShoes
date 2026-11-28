# Aurora Bags & Shoes

An interactive storefront prototype for a Lagos bags and shoes marketplace. Aurora uses warm gold with deep evergreen to suggest a premium feel while keeping text easy to read. The custom Aurora mark is in `public/brand-mark.svg` and is also the browser icon.

## Run it

Requires Node.js 18 or newer. There are no package dependencies to install.

```sh
npm start
```

Then visit <http://localhost:4173>.

## Disposable sample data

The demo seed installs six example products and a sample trackable order. It is served locally by the small `/api/demo` endpoint.

```sh
npm run seed-demo
```

Remove the seed file with:

```sh
npm run clear-demo
```

The commands create and remove only `public/demo-seed.json`. The built-in fallback catalogue remains available after removal. To clear demo activity saved by the browser (cart, sample accounts, orders, seller applications and support notes), clear this site’s local storage in your browser settings.

## What the prototype includes

- Always-visible search, category and budget shortcuts, price/rating sort, sample ratings, seller badges, discount cues and delivery estimates.
- Save favourites, add-to-bag comparison shopping, shoe size choice, shareable product links and a direct “Buy it now” path.
- Sample checkout with delivery or Lagos pickup, payment preference preview, generated order numbers, buyer purchase history and order tracking.
- Buyer account creation, seller sign-in/application, a seller studio for shop profile and product listings, plus an admin workspace for overview, orders, products, customers, seller applications, support and store settings.
- Help centre, buying guide, delivery/return information, complaints/feedback form, and email signup.
- An in-product portfolio case study at **Product thinking** in the footer. The design rationale and journey notes are also in [docs/DESIGN_NOTES.md](docs/DESIGN_NOTES.md).

## Reference approach

Aurora adapts Jumia’s category-led browsing, deals, ratings, seller assurance and delivery visibility, then borrows Selar’s seller-first storefront setup, direct product-to-checkout path and unified buyer purchase history. The goal is a focused bags-and-shoes marketplace: familiar commerce patterns stay easy to reach, while unrelated mega-catalogue complexity is left out. The reference findings and the product decisions they informed are documented in the design notes.

The first visit to **Admin workspace** offers local demo admin setup. Buyer/seller accounts, orders and form submissions are browser-only. Checkout, reviews, seller checks, delivery estimates and payment options are illustrative sample data: no payment is collected, and no live email, inventory service, shipping provider or account system is connected. Treat this as a disposable portfolio prototype rather than a live shop.

Product photography is loaded from Unsplash. A network connection is needed to display it.
