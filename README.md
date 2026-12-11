# Online Food Ordering System (FoodExpress)

A responsive React.js and Vite web application for browsing a food menu, searching and filtering dishes, managing a shopping cart, placing validated orders, and tracking order history with `localStorage` persistence.

## Features

- **Food Menu & Filtering**: Search dishes by name, filter by category (`All`, `Rice`, `Noodle`, `Fast Food`, `Drink`), and check `Available` / `Unavailable` badges.
- **Shopping Cart**: Add available items, adjust quantities (`+` / `-`), remove items, and view automatic subtotal, `$1.00` delivery fee, and grand total calculations.
- **Checkout & Validation**: Controlled form validating customer name, phone number, and delivery address, plus payment method selection, optional order notes, and generated order confirmation numbers (`ORD-XXXX`).
- **Order History & Demo Status Updates**: View placed orders, inspect full order details, update order statuses (`Pending`, `Preparing`, `Completed`, `Cancelled`), and persist cart and order data in `localStorage`.

## Project Structure

```text
Online_Food_Ordering/
├── public/
│   └── images/           # Food images referenced by src/data/foods.js
├── src/
│   ├── components/
│   │   ├── CategoryFilter.jsx
│   │   ├── CheckoutForm.jsx
│   │   ├── FoodCard.jsx
│   │   ├── FoodMenu.jsx
│   │   ├── Navbar.jsx
│   │   ├── OrderDetails.jsx
│   │   ├── OrderList.jsx
│   │   ├── SearchBar.jsx
│   │   └── ShoppingCart.jsx
│   ├── data/
│   │   └── foods.js
│   ├── styles/
│   │   ├── cart.css
│   │   ├── global.css
│   │   └── menu.css
│   ├── App.jsx
│   └── main.jsx
└── package.json
```

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```
2. Add food image files inside `public/images/` matching the paths in `src/data/foods.js` (or keep the fallback handler active while testing).
3. Start the development server:
   ```bash
   npm run dev
   ```