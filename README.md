# 🥬 KachaBazar

**Reduce vegetable waste. Save restaurant costs. Connect local markets.**

KachaBazar is a marketplace that connects local vegetable shops with nearby restaurants, so end-of-day surplus produce is sold at a discount instead of thrown away. Each listing carries a Green / Yellow / Red freshness indicator.

**Team Bagha** · Aethermind 2026 · Sector 2.1: Agriculture (Agro / Agritech) · SDG 12, Target 12.3

🔗 **Live prototype:** https://adiatmyfriend.github.io/KachaBazar/

## The problem
- Local vegetable shops end the day with unsold stock and lose money on it.
- Restaurants want affordable vegetables but cannot easily find nearby surplus.
- Buyers lack reliable freshness information.
- The FAO reports that 20-44% of fruits and vegetables in Bangladesh are lost after harvest.

## Round 1 status: frontend only
A static, browser-only prototype built with plain HTML, CSS and JavaScript. There is no backend, database, API server, build step or AI code. Backend, database and AI work starts when the build phase opens on Dec 11, 2026 at 12:00 PM.

## What works in the demo
- Buyer and seller selection with a simulated sign-in
- Product browsing, search, category filtering and sorting
- Basket, quantity controls and a demo checkout
- Seller dashboard and listing form, with a product photo preview in the browser
- Freshness indicators and a demo chat

## Demo-only limitations
Sign-in is simulated: no account is created and no credentials are stored or sent. Products, basket, orders and chat are demo interactions in the browser, and checkout does not process payments. Do not enter real passwords or sensitive information.

## Run locally
1. Download or clone this repository.
2. Open `index.html` in a modern browser (keep `kachabazar.css` and `kachabazar.js` in the same folder).

## Team
- Abdullah Al Adiat, BRAC University
- Mohaimenul Islam, BRAC University
- Syed Sammam Ahmed, BRAC University

## AI and outside tools used
- Claude (Anthropic): used to help generate the front-end code.
- Unsplash: product and hero images.
- Google Fonts (DM Sans, Manrope): fonts.

## License
MIT. See the [LICENSE](LICENSE) file.
