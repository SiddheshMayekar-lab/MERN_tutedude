# Stride - React Context API
A small shoe store demonstrating shared cart state using createContext, useContext and useState. React Router handles shop, cart and payment routes. Cart quantities and totals are shared across pages. Payment is a simulation with HTML form validation; use test details only. No card data is stored or transmitted. Cart state resets on page refresh.

## Run locally
- npm install
- npm run dev
- Open the URL printed by Vite.

## Test manually
Add shoes, change quantities, remove items, proceed to payment, return to shopping and check the cart is unchanged. Enter test details (Test User, 4242424242424242, 12/29, 123) and submit. Verify the confirmation and empty cart. Check the mobile layout.

## Deploy
Run npm run build. On Vercel select Vite, set build command to npm run build and output directory to dist. The rewrite configuration supports direct route visits.
