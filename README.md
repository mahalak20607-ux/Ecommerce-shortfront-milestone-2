# ShopEase – E-Commerce Storefront

A modern, responsive e-commerce web application built using React. ShopEase allows users to explore products, search and filter items, view product details, and manage their shopping cart.

## Project Overview

ShopEase is a frontend e-commerce application that uses the Fake Store API to display real-time product data. It provides a clean shopping experience with product browsing, category filtering, sorting, and cart management.

## Features

- **Product Listing:** Display products fetched from the Fake Store API.
- **Product Details:** View product images, descriptions, prices, and ratings.
- **Search Products:** Search products by their names.
- **Category Filtering:** Filter products based on categories.
- **Product Sorting:** Sort products by price and name.
- **Shopping Cart:** Add and remove products from the cart.
- **Quantity Management:** Increase or decrease product quantities.
- **Cart Summary:** Automatically calculate item count and total price.
- **Local Storage:** Preserve cart items after refreshing the page.
- **Responsive Design:** Supports desktop, tablet, and mobile screens.
- **Error Handling:** Display loading indicators and error messages.
- **404 Page:** Handle invalid routes.

## Technologies Used

| Technology | Purpose |
|---|---|
| React.js | Frontend development |
| JavaScript | Application logic |
| HTML5 | Page structure |
| CSS3 | Styling and responsive design |
| React Router DOM | Page navigation |
| Context API | Global cart state management |
| Fake Store API | Product data |
| Local Storage | Cart persistence |
| Vite | Development and build tool |

## Project Structure

```text
react-project/
│
├── public/
│
├── src/
│   ├── assets/
│   │
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── ProductCard.jsx
│   │   ├── Loading.jsx
│   │   └── ErrorMessage.jsx
│   │
│   ├── context/
│   │   └── CartContext.jsx
│   │
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── ProductDetails.jsx
│   │   ├── Cart.jsx
│   │   └── NotFound.jsx
│   │
│   ├── services/
│   │   └── productService.js
│   │
│   ├── styles/
│   │   ├── global.css
│   │   ├── navbar.css
│   │   ├── product.css
│   │   ├── loading.css
│   │   ├── error.css
│   │   ├── home.css
│   │   ├── product-details.css
│   │   ├── cart.css
│   │   └── not-found.css
│   │
│   ├── App.jsx
│   └── main.jsx
│
├── index.html
├── package.json
├── package-lock.json
└── README.md
```

## Installation and Setup

### 1. Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### 2. Navigate to the Project Folder

```bash
cd react-project
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Start the Development Server

```bash
npm run dev
```

### 5. Open in Browser

```text
http://localhost:5173/
```

## API Integration

This project uses the Fake Store API to retrieve product information.

**API Base URL:** https://fakestoreapi.com

| Endpoint | Description |
|---|---|
| `/products` | Fetch all products |
| `/products/{id}` | Fetch a specific product |
| `/products/categories` | Fetch product categories |

## Application Pages

- **Home Page:** Browse, search, filter, and sort products.
- **Product Details Page:** View complete product information.
- **Shopping Cart Page:** Manage products and calculate totals.
- **404 Page:** Display an error for unavailable pages.

## Cart Management

The Context API manages the shopping cart across the application. Local Storage saves cart information so that items remain available after a browser refresh.

## Future Enhancements

- User authentication and registration.
- Wishlist functionality.
- Secure payment gateway integration.
- Order history and tracking.
- Backend and database integration.

## Author

**Mahalakshmi S**

B.E. Computer Science and Engineering

Prathyusha Engineering College

## License

This project is developed for educational and learning purposes.

---

**ShopEase – Find Your Style. Shop With Ease.**