# 🛒 ProductX — Modern E-Commerce Platform

ProductX is a premium, feature-rich E-Commerce client application engineered with **React 19**, **TypeScript**, **Vite 8**, and the newly released **Tailwind CSS v4**. It features an elegant interface with rich micro-interactions, responsive grid layouts, advanced product filtering (featuring a mobile filter drawer), persistent state management, and real-time alerts.

The application communicates with a high-fidelity backend API ([DummyJSON](https://dummyjson.com)) to display catalogs, handle searches, fetch product specs, reviews, and related items.

---

## 🌟 Key Features

* **🏠 Immersive Homepage:** Engaging landing area showcasing categorized routes, premium hero sections, and featured product listings.
* **🔍 Dynamic Search & Debouncing:** Instant product search powered by a custom debouncing hook (`useDebounce`) to minimize API pressure and ensure high responsiveness.
* **⚡ Advanced Filtering & Sorting:**
  * Multi-dimensional filtering by Category, Price range, and Review rating.
  * Sorting options (e.g. Price, Rating, Popularity) to tailor product lists.
  * Seamless responsive handling: Filters move to a custom, sliding bottom drawer on mobile viewports.
* **🛍️ Persistent Shopping Cart:** Add, remove, increase, and decrease item quantities. Items are persisted across browser restarts using local storage.
* **❤️ Session-Aware Wishlist:** Keep track of favorite items with a dedicated wishlist tab.
* **📄 Product Detail View:** Includes high-fidelity image display, technical specifications, mock customer reviews (with star ratings), and dynamic related products slider.
* **🎨 Premium Aesthetics & UX:**
  * Powered by Tailwind CSS v4 and custom typography.
  * Backdrop filters, glassmorphic header navigation, hover animations, and smooth page transitions.
  * Skeleton loaders (`ProductCardSkeleton`) are displayed during data fetching to optimize perceived performance.
  * Toast notifications via **Sonner** providing prompt, user-friendly feedback on all major cart and wishlist actions.

---

## 🛠️ Technology Stack

| Technology | Purpose | Description |
| :--- | :--- | :--- |
| **React 19** | Core UI | Component-based state management, custom context hooks, and rendering logic. |
| **TypeScript** | Type Safety | Interface definitions, API response mapping, and compiler-level bug prevention. |
| **Vite 8** | Build Tool | Ultra-fast Hot Module Replacement (HMR) and production-ready bundling. |
| **Tailwind CSS v4** | UI Styling | Utilizes the `@tailwindcss/vite` plugin for modern CSS compilation and custom design tokens. |
| **React Router DOM v7** | Routing | Declarative routing framework for nested layouts, dynamic path parameters, and query state. |
| **Axios** | HTTP Client | Centralized instance targeting `https://dummyjson.com` with default headers and base routing. |
| **Shadcn UI & Base UI** | UI Primitives | Accessible UI primitives and drawers (`@base-ui/react`, `@/components/ui`). |
| **Sonner** | Notifications | Toast notifications for cart, wishlist, and form submissions. |

---

## 📂 Directory Structure

Here is a look at the project's folder layout and the purpose of key modules:

```text
├── components/            # Shared Shadcn UI primitives (buttons, inputs, etc.)
├── src/
│   ├── api/               # API endpoints configuration and Axios setup
│   │   ├── api.ts         # Routes mapping for DummyJSON endpoints
│   │   ├── axiosInstance.ts # Axios client initialization
│   │   └── productApi.ts  # Functions for categories, filters, and searches
│   ├── assets/            # Static assets (images, banners, SVG logos)
│   ├── components/        # Feature-specific React components
│   │   ├── Cart/          # Cart controllers (quantity buttons, summary card)
│   │   ├── HomePage/      # Landing page sections (Hero, Categories, Products)
│   │   ├── ProductDetail/ # Detailed specifications, ratings, and customer reviews
│   │   ├── Products/      # Product grid, filters (Price, Category, Rating), mobile drawers
│   │   ├── skeleton/      # Visual loading skeletons for asynchronous states
│   │   ├── Footer.tsx     # Site footer with brand info and contact routes
│   │   ├── Header.tsx     # Glassmorphic navbar with sticky positioning and responsive links
│   │   ├── SearchBar.tsx  # Interactive search bar input
│   │   └── StarRating.tsx # Dynamic SVG-based rating component
│   ├── Hooks/             # Custom React Hooks & State Contexts
│   │   └── CartContext.tsx # Central Cart & Wishlist provider with localStorage syncing
│   ├── lib/               # Utility functions and debouncing helpers
│   ├── Pages/             # High-level page components mapped to routing paths
│   │   ├── About.tsx      # Company/platform details page
│   │   ├── Cart.tsx       # Shopping cart list and price computations
│   │   ├── Categories.tsx # Dynamic category listing pages
│   │   ├── Contact.tsx    # Customer support contact form
│   │   ├── Home.tsx       # Gateway page
│   │   ├── NotFound.tsx   # Custom 404 page
│   │   ├── ProductDetails.tsx # Detailed single product page with reviews
│   │   ├── Products.tsx   # Store catalog page with desktop filters & mobile FAB drawer
│   │   ├── SearchProduct.tsx # Search queries results listings
│   │   └── Wishlist.tsx   # Saved products shelf
│   ├── Types/             # TypeScript types and interfaces (types.ts)
│   ├── App.css            # Custom CSS animations and overrides
│   ├── App.tsx            # Main application layout and routes declarations
│   ├── index.css          # Tailwind CSS global entrypoint
│   └── main.tsx           # Client entrypoint bootstrapping the React DOM
├── index.html             # Single Page Application HTML shell
├── package.json           # Scripts, dependencies, and manifest configuration
├── tsconfig.json          # TypeScript workspace settings
└── vite.config.ts         # Vite build bundler configuration with path aliases
```

---

## ⚡ Getting Started

Ensure you have [Node.js](https://nodejs.org/) installed on your machine. This project uses **pnpm** as its package manager.

### 1. Installation

Clone the repository and install the project's dependencies:

```bash
# Clone the repository (if applicable)
git clone <repository-url>
cd E-commercce

# Install dependencies using pnpm
pnpm install
```

### 2. Running Locally

To start the Vite development server with Hot Module Replacement (HMR):

```bash
pnpm dev
```

The application will run locally, typically accessible at `http://localhost:5173`.

### 3. Building for Production

To run the TypeScript compiler checks and compile a minified production bundle to the `/dist` directory:

```bash
pnpm build
```

To preview the built production bundle locally:

```bash
pnpm preview
```

---

## 🔌 API Integration

ProductX integrates dynamically with the **DummyJSON API**. All endpoint references are configured centrally in `src/api/api.ts` and triggered asynchronously inside components:

* **Get Products:** `GET /products?limit={limit}&skip={skip}`
* **Get Details:** `GET /products/{id}`
* **Category list:** `GET /products/categories`
* **Filter by Category:** `GET /products/category/{category}`
* **Search Products:** `GET /products/search?q={query}`
* **Sorting & Filter:** `GET /products?sortBy={by}&order={order}`
