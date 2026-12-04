# Cart Feature Specification

## Overview
The cart feature allows users to select cars from the inventory and add them to a shopping cart. The cart persists data across sessions and integrates with the enquiry flow for users to submit requests about selected vehicles.

## Storage & Persistence
- **Storage method**: `localStorage` under key `'car-concept-cart'`
- **Data format**: Array of `{ id, qty }` objects matching car IDs from `src/Data/cars.js`
- **Persistence behavior**: Cart state **persists on page refresh** and survives tab closure (user selected "Yes, always persist")
- **Cross-session**: Data persists across browser sessions

## User Isolation
- **Cart model**: Single shared cart (all users share the same cart storage)
- No authentication tying required at this time

## Quantity Management
- **Quantity limits**: **No limits** (any positive integer allowed)
- **Minimum**: 1 (enforced by `updateQty` which removes item if qty < 1)
- **Maximum**: No upper bound

## Cart Operations
- **addToCart(carId, qty = 1)**: Adds car to cart; increments qty if already present
- **removeFromCart(carId)**: Removes item entirely from cart
- **updateQty(carId, qty)**: Updates quantity; removes item if qty < 1
- **clearCart()**: Empties the entire cart

## Enquiry Integration
- **Action after enquiry**: **Keep cart items** (cart remains for future enquiries)
- Users can submit multiple enquiries without losing their cart selection
- Cart items appear in the enquiry summary

## Price Display
- **Price source**: **With taxes/fees** (display includes additional charges beyond base price)
- Current implementation shows base price; spec indicates should include taxes/fees
- Cart summary shows subtotal calculated from `line.price * line.qty`

## Mobile UI Experience
- **Cart access**: **Full cart page only** (navigate to dedicated cart page)
- No sticky/floating cart button on mobile
- Users navigate to `/cart` page for full cart experience

## Component Structure
- **CartProvider** (`src/Context/CartContext.jsx`): Context provider with state and functions
- **Cart page** (`src/Pages/Cart.jsx`): Displays cart items, summary, and checkout actions
- **CarCard** (`src/Components/CarCard.jsx`): Add-to-cart button integrated via `useCart()`
- **Enquiry page** (`src/Pages/Enquiry.jsx`): Receives car reference from cart/URL

## Data Flow
1. User browses cars and clicks "Add to cart" on CarCard
2. `addToCart` updates CartContext state, which triggers `localStorage` save
3. Cart page reads from context, displays items with quantity controls
4. User submits enquiry → cart items included in submission summary
5. Cart remains intact after enquiry submission

## Edge Cases & Constraints
- Invalid car IDs filtered out during cart read/storage
- Items with qty ≤ 0 are automatically removed
- Non-array localStorage values default to empty cart
- Cart empty state shown with "Browse Cars" CTA
- Phone validation: minimum 10 digits in Enquiry form

## Existing Integration Points
- App.jsx wraps all routes with `CartProvider`
- Header/Footer components operate within cart context
- Products page likely displays cars available for adding to cart
- CarDetails page may integrate cart functionality