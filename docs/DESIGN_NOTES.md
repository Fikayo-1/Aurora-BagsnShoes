# Aurora marketplace — portfolio design notes

## The product problem

Aurora is a Lagos bags-and-shoes marketplace prototype. Its challenge is to feel substantial enough to demonstrate an end-to-end marketplace while making the buyer’s next step easy to spot. The homepage must help people discover a piece, decide whether they trust it, choose delivery or pickup, then get support without learning a complicated system.

This is a design prototype informed by public product patterns. It does not claim that any single interface feature caused a company’s commercial success.

## Reference observations

### Jumia: marketplace discovery and fulfilment

- The Nigeria storefront puts search, shopping categories, offers and popular products into the main discovery flow. Jumia’s official-store pages add seller/authenticity cues and explain delivery, returns and payment choices.
- Jumia describes its marketplace and logistics as linked parts of the commerce system. Its logistics model includes pickup stations and third-party delivery partners; its seller resources call out stock accuracy and customer ratings as seller operations concerns.
- Aurora applies those patterns to bags and shoes: visible search; category and budget shortcuts; discounts, ratings, seller labels and delivery estimates on product cards; and pickup/delivery choice with order tracking.

### Selar: independent storefronts and creator commerce

- Selar lets sellers customize branded storefront visuals and sections. Its product setup supports product imagery, pricing and descriptions; the seller path leads from account setup to publishing products.
- Selar’s Quick Checkout reduces steps between a shared product link and checkout. Its buyer app brings purchase history together and includes physical-order tracking.
- Aurora applies these ideas through shop profiles, a seller studio, shareable product links, a direct **Buy it now** path, and a buyer account with purchase history and saved pieces.

## What Aurora borrows and changes

| Commerce job | Reference pattern | Aurora adaptation | Why it fits |
| --- | --- | --- | --- |
| Find an item | Jumia: search, categories, curated deals | Search stays visible; bags, shoes, and budget edits are one tap away | Focused categories reduce hunting without creating a giant department menu |
| Compare items | Jumia: price offers, ratings, seller cues | Rating, review count, seller name, discount, stock and arrival estimate sit on each card | Shoppers can compare before opening every product |
| Trust a seller | Jumia: official store and fulfilment information | “Aurora checked” seller cue and a seller name appear on the product detail | The prototype models trust as an in-context answer; labels are explicitly sample data |
| Move to checkout | Selar: product link can lead into quick checkout | Product link opens its item; **Buy it now** skips bag review, while **Add to bag** remains available | Supports both purposeful single-item orders and comparison shopping |
| Manage a shop | Selar: branded storefront and creator tools | Sellers apply, update shop identity and publish a listing in Seller Studio | Makes the marketplace supply side part of the project, not just an admin-only afterthought |
| Receive an order | Jumia: delivery and pickup network; Selar: purchase history and physical tracking | Checkout offers doorstep delivery or Lagos pickup; buyer history and header tracking expose progress | Fulfilment remains visible both before and after purchase |
| Recover from a problem | Jumia/Selar support and policy surfaces | Persistent help entry, FAQs, complaints form, and admin support inbox | A visible recovery path improves clarity when an order does not go smoothly |

## Keeping the experience focused

The homepage leads with **search → category/deal shortcuts → product comparison → fulfilment reassurance**. Admin and seller tasks remain available in their own workspaces so they do not compete with the shopping flow. The product range stays intentionally narrow; Aurora takes the useful marketplace mechanics from Jumia without reproducing its broad catalogue, and the seller tooling from Selar without turning the customer home page into a creator dashboard.

Key routes to explore in the demo:

1. Search for a bag or shoe, sort by price or rating, and open a product.
2. Choose a shoe size, save a piece, share its product link, or use **Buy it now**.
3. Complete a sample checkout with either delivery or pickup, then find the order in the buyer account or **Track order**.
4. Apply as a seller; create a seller login to open Seller Studio, edit the shop profile and add a listing.
5. Open **Admin workspace** to create an admin login and review orders, listings, support notes and seller applications.

## How the work could be evaluated

These are proposed measures for a future instrumented test, not results from this static demo:

- **Discovery:** search-to-product open rate; time to reach a relevant product; category/deal shortcut usage.
- **Decision confidence:** product-view-to-add rate; use of seller/delivery/returns information; size-selection errors.
- **Checkout:** bag-to-order completion; delivery versus pickup selection; abandonment at address or payment preference.
- **Order support:** successful order lookup; help article use before a complaint; time to locate an order status.
- **Seller onboarding:** application completion; time from approval to first listing; stock completeness and product-page quality.

## Prototype boundaries

Products, reviews, seller checks, stock, order updates, estimated arrival dates and payment preferences are sample content. Cart, accounts, applications and orders are saved in browser storage. The Node server serves the static prototype and optional demo seed file; it does not provide a production account, payment, fulfilment or data API. A real launch would need server-side identity and roles, durable data storage, payment and seller verification integrations, operational delivery/returns policies, and privacy controls.

## References

- [Jumia Nigeria storefront](https://www.jumia.com.ng/)
- [Jumia Official Stores](https://www.jumia.com.ng/mlp-official-stores/)
- [Jumia marketplace and logistics](https://group.jumia.com/business)
- [Jumia seller FAQ: stock and seller operations](https://vendorhub.jumia.com.ng/faq/)
- [Selar: customize a storefront](https://help.selar.com/portal/en/kb/articles/how-to-set-up-your-storefront-on-selar)
- [Selar: Quick Checkout](https://help.selar.com/portal/en/kb/articles/how-to-set-up-quick-checkout-on-selar)
- [Selar: buyer purchases and physical-order tracking](https://selar.com/blog/everything-you-can-do-with-the-selar-mobile-app/)
