# React Coding Exercise — Listings Manager

Thank you for your interest in joining the **iGnosis Tech Engineering Team**.  
This repository contains a coding exercise used in our recruitment process for frontend engineering roles.

Please complete the exercise below, upload your code to a **personal GitHub repository**, and share the link with us.  

⚠️ **Important:** Please **do not fork this repository**. Forks on GitHub are public and may expose your solution to other candidates.  
Instead, download or clone the repo locally, then push your solution to a new repository in your own account.

---

## Prerequisites

Before you begin, ensure you have the following installed on your local machine:

- **Node.js v22.x** (recommended: use `nvm` to manage Node versions)
- **npm** (comes with Node.js) or **Yarn** (optional)
- **Git** (for cloning the repository)

---

## 🚀 Local Setup Instructions

### 1. Clone the Repository

```bash
git clone <repository-url>
cd frontend-task
```

### 2. Install Node.js (if not already installed)

If you have `nvm` (Node Version Manager) installed:

```bash
nvm use
```

This will automatically switch to Node.js v22.x as specified in `.nvmrc`.

If you don't have `nvm`, download and install Node.js v22.x from [nodejs.org](https://nodejs.org/).

### 3. Install Dependencies

Using npm:
```bash
npm install
```

Or using Yarn:
```bash
yarn install
```

### 4. Initialize Mock Service Worker (MSW)

MSW is used to mock API responses for development and testing. Run this one-time setup:

```bash
npx msw init public --save
```

This creates the `mockServiceWorker.js` file in the `public` directory.

### 5. Start the Development Server

Using npm:
```bash
npm run dev
```

Or using Yarn:
```bash
yarn dev
```

The application will start at **http://localhost:5173**

### 6. Access the Application

Open your browser and navigate to:
```
http://localhost:5173
```

You should see the Listings Manager with a professional UI displaying a list of products.

> **Note:** The API is mocked using MSW. To view mock API responses, use DevTools → Network → Fetch/XHR or run `fetch('/products')` in the browser console.

---

## 🧪 Testing Instructions

### Run All Tests

To run the test suite:

Using npm:
```bash
npm test
```

Or using Yarn:
```bash
yarn test
```

This runs tests in watch mode. Press `q` to quit.

### Run Tests Once (CI Mode)

To run tests once and exit:

Using npm:
```bash
npm run test:ci
```

Or using Yarn:
```bash
yarn test:ci
```

### View Test Coverage (Optional)

To see test coverage report:

```bash
npm test -- --coverage
```

### What's Being Tested

The test suite includes:
- ✅ Product list rendering from MSW mock API
- ✅ Search filtering functionality
- ✅ Component integration with React Router

All tests use:
- **Vitest** as the test runner
- **React Testing Library** for component testing
- **MSW (Mock Service Worker)** for API mocking
- **jsdom** for browser environment simulation

---

## 🛠️ Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server (Vite) |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build locally |
| `npm test` | Run tests in watch mode |
| `npm run test:ci` | Run tests once (for CI/CD) |
| `npm run lint` | Run ESLint to check code quality |

---

## 📁 Project Structure

```
frontend-task/
├── public/
│   └── mockServiceWorker.js    # MSW service worker
├── src/
│   ├── features/
│   │   └── products/
│   │       ├── ProductList.tsx      # Product listing page
│   │       ├── ProductDetails.tsx   # Product detail page
│   │       ├── Toolbar.tsx          # Search/filter/sort toolbar
│   │       ├── useProducts.ts       # Custom data fetching hook
│   │       └── ProductList.test.tsx # Test suite
│   ├── mocks/
│   │   ├── browser.ts          # MSW browser setup
│   │   ├── server.ts           # MSW server setup (for tests)
│   │   ├── handlers.ts         # API mock handlers
│   │   └── data/
│   │       └── products.json   # Mock product data
│   ├── App.tsx                 # Main app component
│   ├── main.tsx                # App entry point
│   ├── types.ts                # TypeScript type definitions
│   ├── styles.css              # Global styles & design system
│   └── reset.css               # CSS reset
├── vitest.config.ts            # Vitest configuration
├── vite.config.ts              # Vite configuration
└── package.json                # Dependencies and scripts
```

---

## 🐛 Troubleshooting

### Issue: Port 5173 is already in use

**Solution:** Kill the process using that port or specify a different port:
```bash
npm run dev -- --port 3000
```

### Issue: MSW not working

**Solution:** Re-initialize MSW:
```bash
npx msw init public --save
```

### Issue: Tests failing

**Solution:** Ensure dependencies are installed and MSW is initialized:
```bash
npm install
npx msw init public --save
npm test
```

### Issue: `nvm: command not found`

**Solution:** Either install `nvm` or manually install Node.js v22.x from [nodejs.org](https://nodejs.org/).

### Issue: Module not found errors

**Solution:** Clear cache and reinstall:
```bash
rm -rf node_modules package-lock.json
npm install
```

---

## 📌 Coding Exercise

You will build a small **Listings Manager** for products (think simple marketplace admin).  
A minimal API is mocked using **MSW** so the app runs offline and tests are deterministic.

The list and toolbar are intentionally unimplemented. Build the structure and styling you think is appropriate.

When the starter runs, you'll see placeholder notes on the Products and Details pages. Replace them as you implement the UI and data flow.


### Timebox

Please spend **no more than 3–4 hours** on this exercise.  
Focus on the **core requirements first**. We are more interested in how you approach the problem than in feature completeness.  

Completing all core requirements is considered a strong submission.

---

### 🎯 Core Requirements

- **Product List**
  - Display a **paginated list** of products.
  - Each product shows: name, price, category, and stock status.
  - Sorting (by price, name, etc.)
- **Product Details**
  - Allow users to view details of a product on a separate route (or modal).
- **Search & Filter**
  - Provide search by product name.
  - Allow filtering by category.
- **States**
  - Handle loading, empty, and error states gracefully.
- **Accessibility**
  - Implement search, filter, and pagination controls with accessible markup (labels, roles, keyboard navigation).

👉 The structure for the toolbar (search, filter, sort) is **intentionally not provided** — please design and implement this yourself (you may use component libraries).

---

## 🔗 API (Mocked with MSW)

The mock server provides these endpoints:

- `GET /products?query=&category=&page=1&limit=10`  
- `GET /products/:id`  

Seed data is in `src/mocks/data/products.json`.  
You can adjust mock behavior in `src/mocks/handlers.ts`.

---

## ✅ What We Evaluate

- **Code quality & structure** — components, hooks, state management, TypeScript hygiene  
- **UX & product thinking** — sensible defaults, empty/loading/error states, responsiveness, accessibility  
- **UI skills** — how you design and implement the search/filter/sorting controls without a prebuilt scaffold  
- **Testing** — provide at least a couple of meaningful tests that demonstrate your testing approach  
- **Communication** — notes in your README about design decisions, trade-offs, and what you'd do with more time  

---

## 📤 Submission Instructions

1. Complete the exercise.  
2. Push your solution to a **personal GitHub repo** (do not fork this one).  
3. Share the repository link through the Google Form (please check your email)

---

## 🚀 Implementation Notes

### What Was Built

This implementation includes all core requirements:

- **Product List** with pagination (8 items per page)
- **Search** by product name (real-time filtering)
- **Category filter** (dynamically populated from data)
- **Sorting** by price (ascending/descending) and name (A-Z/Z-A)
- **Product Details** page with loading/error/content states
- **Accessible markup** with ARIA labels, roles, keyboard navigation support
- **Tests** using Vitest + React Testing Library + MSW

### Design Decisions

1. **Client-side sorting & pagination**: The MSW mock returns all matching results, so I implemented sorting and pagination client-side for simplicity. In a real API scenario, I'd pass sort/page params to the server.

2. **Custom hook (`useProducts`)**: Encapsulates data fetching, error handling, and loading states. Makes the component cleaner and testable.

3. **Toolbar component**: Designed as a controlled component with accessible form controls (labels, ARIA attributes). Includes a "Clear" button for quick reset.

4. **Price format**: Converted cents to dollars (divided by 100) since mock data uses cents (e.g., 8999 → $89.99).

5. **Modern UI/UX**: Implemented a professional design system with:
   - CSS custom properties for consistent theming (colors, spacing, shadows)
   - Card-based grid layout with hover effects
   - Skeleton loading states for better perceived performance
   - Responsive design with mobile-first approach
   - Accessible buttons, inputs, and navigation with focus states
   - Professional header with sticky positioning
   - Footer with attribution

6. **Responsive design**: Grid layouts automatically adapt from multi-column to single-column on smaller screens. Toolbar fields stack vertically on mobile devices.

### Trade-offs

- **No debouncing on search**: For better UX with large datasets, I'd debounce search input (e.g., 300ms delay).
- **No URL state**: Filters/pagination are in React state only. A production app would sync with URL query params for bookmarking/sharing.
- **Limited test coverage**: Added 2 tests demonstrating fetch and search. Would add tests for sorting, pagination, error states, and ProductDetails.
- **Inline styles**: Used inline styles for rapid prototyping while maintaining the design system through CSS variables. In production, I'd migrate to CSS modules or styled-components for better maintainability.

### What I'd Add With More Time

- **Advanced animations** with Framer Motion for smoother transitions
- **URL persistence** for filters/pagination using `useSearchParams`
- **Debounced search** to reduce re-renders
- **Optimistic updates** for better perceived performance
- **Test coverage** for all user flows (sorting, pagination edge cases, error scenarios, ProductDetails)
- **Error boundaries** for graceful error handling
- **Keyboard shortcuts** (e.g., "/" to focus search, arrow keys for navigation)
- **Dark mode** toggle with theme persistence
- **Product image support** with lazy loading and fallbacks
- **Pagination info** showing "Showing 1-8 of 12 results"
- **Sorting animations** when reordering items

---
