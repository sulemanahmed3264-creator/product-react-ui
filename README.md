# Product Store (React)

A product store front end built with React, Vite, and React Router. It connects to a separate Express + MongoDB back end (`product-api`).

## Features
- Home, Products, Product Detail, New Product, About, and 404 pages
- Product list with images, prices, and stock status
- Form to add a new product
- Error boundary to catch rendering errors

## Tech stack
React, Vite, React Router, JavaScript (ES6+)

## Run locally
1. Install the packages:
   ```bash
   npm install
   ```
2. Create a `.env` file in the project root:
   ```
   VITE_API_KEY=your-api-key
   ```
3. Start the back end (`product-api`) on port 3000.
4. Start the front end:
   ```bash
   npm run dev
   ```
5. Open http://localhost:5173

## Project structure
- `src/pages/`: full pages
- `src/components/`: reusable pieces (Navbar, ProductCard, ErrorBoundary)
- `src/api/config.js`: back end address and API key

## Author
Suleman Ahmed