# Premium E-Commerce Website (Task 5)

A responsive, single-page application (SPA) e-commerce portal featuring premium glassmorphism, live catalogue searches, category filters, and an interactive payment terminal with a 3D flipping credit card preview.

## Architecture & Views

- **Homepage:** Features an audio product hero display showcasing the generated headphones assets, quick links to the store, and core features cards.
- **Products:** Detailed product lists showing rating stars, category tags, item summaries, pricing, and active shopping cart actions.
- **Cart:** Dedicated bag manager showing added products, editable item counts, express shipping thresholds, tax calculations, and checkout triggers.
- **Checkout:** Final checkout terminal containing fields for billing addresses and credit card credentials.
- **Success Modal:** Confirms payment processing with an order confirmation ID and final total receipt summary.

## Features

- **Live Product Search:** A responsive navigation search input that immediately filters products by title and description, automatically switching to the catalog tab when the user starts typing.
- **Category Filter Toggles:** Quick filters (All, Audio, Wearables, Accessories) to filter products instantly.
- **3D Card Visualizer:** Input fields for card credentials (number, expiry, name, CVV) update a glassmorphic debit card live.
- **Perspective Card Rotation:** Focus on the CVV box automatically rotates the virtual card 180 degrees using CSS 3D perspectives to show the rear magnetic signature strip, rotating it back on focus blur.

## How to Run the Project

1. Navigate to the `/Task5-Ecommerce-UI` folder.
2. Open `index.html` in any web browser.
3. Test key interactions:
   - Type in the search bar to jump to the catalogue.
   - Add items to the cart and see the navbar counts update.
   - Go to the cart, review totals, and proceed to checkout.
   - Type in the credit card boxes to see card characters update, and focus CVV to flip the card in 3D.
