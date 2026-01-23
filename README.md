ShopSphere - Modern E-commerce Frontend
=======================================

Overview
--------
ShopSphere is a fully responsive e-commerce frontend built with React.js and Tailwind CSS. It features a clean user interface with product browsing, shopping cart functionality, user authentication, and a complete checkout process.

Features
--------
- Product browsing by collection, category, and subcategory
- Shopping cart with add/remove items and quantity adjustment
- User authentication (Login/Signup)
- Multi-step checkout process with payment methods
- Order management and tracking
- Responsive mobile-first design
- Product search functionality
- Toast notifications for user feedback

Tech Stack
----------
- React 18
- React Router DOM (navigation/routing)
- Tailwind CSS (styling)
- React Toastify (notifications)
- Context API (state management)

Project Structure
-----------------
src/
├── assets/           # Images, icons, static assets
├── components/       # Reusable UI components
│   ├── Navbar.jsx
│   ├── Footer.jsx
│   ├── SearchBar.jsx
│   ├── Title.jsx
│   ├── CartTotal.jsx
│   ├── Hero.jsx
│   ├── LatestCollection.jsx
│   ├── BestSeller.jsx
│   ├── OurPolicy.jsx
│   ├── NewsletterBox.jsx
│   └── RelatedProducts.jsx
├── context/          # Global state
│   └── ShopContext.jsx
├── pages/           # Page components
│   ├── Home.jsx
│   ├── Collection.jsx
│   ├── About.jsx
│   ├── Contact.jsx
│   ├── Product.jsx
│   ├── Cart.jsx
│   ├── Login.jsx
│   ├── PlaceOrder.jsx
│   └── Orders.jsx
└── App.jsx          # Main application

Installation & Setup
--------------------
1. Clone repository:
   git clone <repository-url>
   cd shopsphere-frontend

2. Install dependencies:
   npm install

3. Install required packages:
   npm install react-router-dom react-toastify
   npm install -D tailwindcss postcss autoprefixer
   npx tailwindcss init -p

4. Configure Tailwind CSS:
   Update tailwind.config.js:
   module.exports = {
     content: ["./src/**/*.{js,jsx,ts,tsx}"],
     theme: { extend: {} },
     plugins: []
   }

   Add to src/index.css:
   @tailwind base;
   @tailwind components;
   @tailwind utilities;

5. Start development server:
   npm start

Key Components
--------------
App.jsx:
  - Main application with routing
  - Includes Navbar, SearchBar, Footer
  - Toast notifications setup
  - Responsive padding

ShopContext.jsx:
  - Global state management
  - Shopping cart operations
  - Search functionality
  - Currency formatting (₹)
  - Navigation

Pages:
  - Home: Hero, collections, best sellers
  - Product: Detailed view with images/sizes
  - Cart: Shopping cart management
  - Login: Auth form (login/signup toggle)
  - PlaceOrder: Checkout with payment
  - Orders: Order history

Shopping Cart Features
----------------------
- Requires size selection before adding to cart
- Quantity increment/decrement
- Size variant tracking
- Real-time updates
- Automatic total calculation

Payment Methods
---------------
- Stripe (credit card)
- Razorpay (payment gateway)
- Cash on Delivery
- Radio button selection

Responsive Design
-----------------
Breakpoints:
- sm: 640px (mobile)
- md: 768px (tablet)
- lg: 1024px (desktop)
- xl: 1280px (large desktop)

API Integration Points
----------------------
(Note: Backend not implemented in provided code)
Required endpoints:
- /api/products (fetch products)
- /api/auth/login (authentication)
- /api/orders (order management)
- /api/payment (payment processing)

Environment Variables
---------------------
Create .env file:
REACT_APP_API_URL=http://localhost:5000/api
REACT_APP_STRIPE_PUBLIC_KEY=your_stripe_key
REACT_APP_RAZORPAY_KEY=your_razorpay_key

Build & Deployment
------------------
Build for production:
npm run build

Deploy to:
- Vercel: vercel --prod
Common Issues
-------------
1. Routing in production: Use HashRouter instead of BrowserRouter
2. Tailwind classes not working: Restart dev server
3. Cart state not persisting: Implement localStorage
4. Images not loading: Check asset paths in assets/assets.js

Development Notes
-----------------
- Functional components with hooks
- Context API for global state
- Dynamic routing with React Router
- Conditional rendering
- Form handling with controlled components

License
-------
MIT License

Last Updated: December 2024