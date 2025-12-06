# GroceryShopping - Setup Guide

## Quick Start

1. **Open the website**: Simply open `index.html` in a web browser
2. **No server required**: The website works entirely client-side using localStorage

## Admin Access

- **URL**: `admin-login.html`
- **Username**: `admin`
- **Password**: `admin123`

## Payment Integration

To enable Razorpay payments:

1. Sign up at https://razorpay.com
2. Get your API key from the dashboard
3. Open `js/payment.js`
4. Replace `YOUR_RAZORPAY_KEY_ID` with your actual Razorpay key

**Note**: Without a Razorpay key, the system will prompt to create test orders (for development/testing purposes).

## Features

### Customer Features
- Browse products by category
- Search products
- Add products to cart
- User registration/login
- Checkout with address
- Payment integration (Razorpay)
- Order confirmation with print bill

### Admin Features
- Dashboard with statistics
- Manage Categories (Add/Edit/Delete)
- Manage Products (Add/Edit/Delete)
- View all orders
- Generate monthly sales reports
- Export reports as CSV

## Data Storage

- All data is stored in browser's localStorage
- Initial data loads from JSON files in `data/` folder
- Categories: `data/categories.json`
- Products: `data/products.json`
- Orders: Stored in localStorage (starts empty)

## Image Handling

- Category icons: Place in `images/categories/` or use image URLs
- Product images: Place in `images/products/` or use image URLs
- Admin panel supports base64 image uploads

## Browser Compatibility

- Modern browsers (Chrome, Firefox, Safari, Edge)
- Requires JavaScript enabled
- localStorage support required

## Development

The website is built with:
- HTML5
- CSS3 (Responsive design)
- Vanilla JavaScript
- localStorage for data persistence
- Razorpay SDK for payments

## Testing

1. Browse categories and products
2. Add items to cart
3. Register/login as user
4. Complete checkout (use test mode if Razorpay not configured)
5. View order confirmation
6. Login as admin to manage products/categories
7. Generate sales reports

## Troubleshooting

- **Images not loading**: Check image URLs or use placeholder images
- **Payment not working**: Ensure Razorpay key is configured or use test mode
- **Data not persisting**: Check browser localStorage is enabled
- **Admin login not working**: Default credentials are admin/admin123



