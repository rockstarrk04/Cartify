# Cartify

**Cartify** is a responsive shopping application built with React and Vite. It provides a customer storefront and an administrator portal for managing products and users, backed by a local REST-style JSON API.

## Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Architecture](#project-architecture)
- [Getting Started](#getting-started)
- [Environment Variables](#environment-variables)
- [Available Scripts](#available-scripts)
- [Application Routes](#application-routes)
- [REST API](#rest-api)
- [Data Model](#data-model)
- [Project Structure](#project-structure)
- [Development Guidelines](#development-guidelines)
- [Building and Previewing](#building-and-previewing)
- [Troubleshooting](#troubleshooting)
- [Security Notes](#security-notes)
- [Contributing](#contributing)
- [License](#license)

## Features

### Shopping experience

- Browse featured and new-arrival products
- Filter the catalog by category
- View product details, descriptions, ratings, prices, and images
- Search-free, responsive storefront navigation
- Add products to a user-specific cart
- Increase, decrease, or remove cart items
- View item totals and cart order summaries
- Switch between persistent light and dark themes
- Receive success, error, and informational toast notifications

### User accounts

- Role-based user login
- Protected customer routes
- SHA-256 password verification
- Session persistence in browser local storage
- Password recovery information screen

### Administrator tools

- Admin login
- Protected administrator routes
- Browse, add, view, and delete products
- Browse and delete registered users
- Add users with validation and confirmation dialogs
- Separate admin navigation and customer navigation

## Tech Stack

| Area | Technology |
| --- | --- |
| UI library | React 19 |
| Build tool | Vite 8 |
| Routing | React Router DOM 7 |
| HTTP client | Axios |
| UI components | Material UI Icons and Emotion |
| Notifications | React Toastify |
| Styling | CSS, CSS variables, responsive layouts |
| Mock REST API | JSON Server |
| Authentication data | SHA-256 hashes and browser local storage |

## Project Architecture

Cartify is a client-side React application with a REST API boundary:

```text
Browser
  -> React Router
  -> Authentication context
  -> Axios API client
  -> JSON Server
  -> src/jsonData/appdata.json
```

- `App.jsx` owns global routes, document metadata, and the theme.
- `AuthContext.jsx` manages the active session and login behavior.
- `ProtectedRoute.jsx` prevents unauthorized access to admin and user portals.
- Portal components define nested routes for their respective dashboards.
- API requests are centralized through `src/config/api.js`.
- Product, user, and cart operations use REST resources.

## Getting Started

### Prerequisites

- Node.js 20.19 or newer
- npm 10 or newer
- A modern web browser

### 1. Clone and install

```powershell
git clone https://github.com/rockstarrk04/Cartify.git
cd Cartify
npm install
```

If the project folder is already cloned, start in the repository root and run `npm install`.

### 2. Create the environment file

```powershell
Copy-Item .env.example .env
```

Update `.env` before starting the application. See [Environment Variables](#environment-variables).

### 3. Start the mock API

The sample database is stored in `src/jsonData/appdata.json`. Run JSON Server on port `4000`:

```powershell
npx json-server@0.17.4 --watch src/jsonData/appdata.json --port 4000
```

The API should be available at `http://localhost:4000`.

### 4. Start the React application

Open a second terminal from the project root:

```powershell
npm run dev
```

Vite will print the local development URL, normally `http://localhost:5173`.

## Environment Variables

Create a `.env` file in the project root. Vite exposes variables only when they begin with `VITE_`.

| Variable | Required | Default | Purpose |
| --- | --- | --- | --- |
| `VITE_API_BASE_URL` | No | `http://localhost:4000` | Base URL for JSON Server API requests |
| `VITE_ADMIN_EMAIL` | No | `admin@gmail.com` | Admin sign-in email |
| `VITE_ADMIN_PASSWORD_HASH` | No | Built-in fallback hash | SHA-256 hash of the configured admin password |

Example:

```dotenv
VITE_API_BASE_URL=http://localhost:4000
VITE_ADMIN_EMAIL=admin@gmail.com
VITE_ADMIN_PASSWORD_HASH=replace_with_a_sha256_password_hash
```

Generate a password hash with Node.js:

```powershell
node -e "console.log(require('crypto').createHash('sha256').update(process.argv[1]).digest('hex'))" "your-admin-password"
```

Copy the output into `VITE_ADMIN_PASSWORD_HASH`, then restart Vite after changing environment variables.

> Never commit real credentials or secrets to `.env`. The repository should keep `.env` local and contain only safe examples in `.env.example`.

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server |
| `npm run build` | Create an optimized production build in `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint across the project |

## Application Routes

### Public routes

| Route | Page |
| --- | --- |
| `/` | Login landing page |
| `/forget` | Password recovery form |
| `/*` | 404 page |

### Customer routes

| Route | Page |
| --- | --- |
| `/usersportal` | Customer home |
| `/usersportal/products` | Product catalog |
| `/usersportal/viewmore/:id` | Product details |
| `/usersportal/carts` | Shopping cart |
| `/usersportal/about` | About page |

Customer routes require an active session with the `user` role.

### Administrator routes

| Route | Page |
| --- | --- |
| `/adminportal` | Administrator home |
| `/adminportal/products` | Product management |
| `/adminportal/viewmore/:id` | Product details and deletion |
| `/adminportal/addproduct` | Add product |
| `/adminportal/users` | User management |
| `/adminportal/addusers` | Add user |

Administrator routes require an active session with the `admin` role.

## REST API

The application currently uses these JSON Server resources:

| Method | Endpoint | Usage |
| --- | --- | --- |
| `GET` | `/products` | List products |
| `GET` | `/products/:id` | Get a product |
| `POST` | `/products` | Create a product |
| `DELETE` | `/products/:id` | Delete a product |
| `GET` | `/users` | List users |
| `POST` | `/users` | Create a user |
| `DELETE` | `/users/:id` | Delete a user |
| `GET` | `/carts?userId=:id` | List a user's cart items |
| `POST` | `/carts` | Add a cart item |
| `PATCH` | `/carts/:id` | Update cart quantity |
| `DELETE` | `/carts/:id` | Remove a cart item |

When using another backend, it must implement the same resource shapes and query behavior.

## Data Model

### Product

```json
{
  "id": 1,
  "title": "Product name",
  "price": 99,
  "description": "Product description",
  "category": "electronics",
  "image": "https://example.com/product.jpg",
  "rating": {
    "rate": 4.5,
    "count": 120
  }
}
```

### User

```json
{
  "id": 1,
  "firstName": "Ram",
  "lastName": "Kumar",
  "contactNumber": "9876543210",
  "email": "ram@gmail.com",
  "passwordHash": "64-character SHA-256 hex string",
  "dateOfBirth": "2004-03-04",
  "place": "Bengaluru"
}
```

Plain-text passwords are not stored by the user-management flow. New users receive a SHA-256 `passwordHash`.

### Cart item

```json
{
  "id": 1,
  "productId": 8,
  "userId": "1",
  "quantity": 2,
  "title": "Product name",
  "price": 100,
  "description": "Product description",
  "category": "jewelery",
  "image": "https://example.com/product.jpg",
  "rating": {
    "rate": 4.5,
    "count": 120
  }
}
```

## Project Structure

```text
cartify/
|-- public/
|   `-- favicon.png
|-- src/
|   |-- Components/
|   |   |-- Admin/          # Admin pages and navigation
|   |   |-- Navbar/         # Role-aware navigation
|   |   |-- Users/          # Customer login and portal
|   |   |-- ConfirmDialog.jsx
|   |   |-- ProtectedRoute.jsx
|   |   `-- SafeImage.jsx
|   |-- Pages/
|   |   |-- Home.jsx
|   |   |-- Products.jsx
|   |   |-- ViewMore.jsx
|   |   |-- Carts.jsx
|   |   |-- About.jsx
|   |   `-- ForgetPassword.jsx
|   |-- assets/
|   |   |-- Images/
|   |   `-- style/
|   |-- config/
|   |   `-- api.js
|   |-- context/
|   |   |-- AuthContext.jsx
|   |   `-- useAuth.js
|   |-- jsonData/
|   |   `-- appdata.json
|   |-- utils/
|   |   |-- format.js
|   |   |-- password.js
|   |   `-- validation.js
|   |-- App.jsx
|   `-- main.jsx
|-- .env.example
|-- index.html
|-- package.json
|-- vite.config.js
`-- README.md
```

## Development Guidelines

- Keep API calls in components or small service modules behind `src/config/api.js`.
- Use the existing role-based route structure instead of adding public access checks ad hoc.
- Preserve accessible form labels, button types, dialogs, loading states, and error alerts.
- Reuse `SafeImage` for image rendering and `formatCurrency` for prices.
- Validate user and product input in `src/utils/validation.js`.
- Keep mock API records in `src/jsonData/appdata.json` compatible with existing resource shapes.
- Test admin and customer flows independently, including unauthorized-route redirects.
- Do not place real API secrets in client-side React or environment variables.

## Building and Previewing

Create a production bundle:

```powershell
npm run build
```

Preview the generated bundle:

```powershell
npm run preview
```

Deploy the contents of `dist/` to a static host that supports React Router fallback rewrites. Configure the host to return `index.html` for unknown application routes.

The production deployment also needs a compatible deployed API. Set `VITE_API_BASE_URL` to that API before building.

## Troubleshooting

### Port 4000 is already in use

Stop the process using port `4000`, or start JSON Server on another port and update `VITE_API_BASE_URL`.

```powershell
npx json-server@0.17.4 --watch src/jsonData/appdata.json --port 4001
```

Then set:

```dotenv
VITE_API_BASE_URL=http://localhost:4001
```

### Products or users do not load

- Confirm JSON Server is running.
- Open `http://localhost:4000/products` in the browser.
- Confirm `VITE_API_BASE_URL` matches the server URL.
- Restart Vite after changing `.env`.

### Login fails

- Verify the user exists in `/users`.
- Create users through the admin portal so passwords are hashed consistently.
- Confirm `VITE_ADMIN_EMAIL` and `VITE_ADMIN_PASSWORD_HASH` match the intended admin credentials.
- Clear `cartify-session` in browser local storage if a stale role/session is cached.

### Images fail to load

External image hosts may block hotlinked requests or become unavailable. Replace the URL with a hosted image or add it to `public/` and use a local public path.

## Security Notes

This project is intended as a frontend demonstration and local development application. JSON Server is not an authentication or production database system.

- SHA-256 alone is not password hashing suitable for a production account system.
- Sessions are stored only in browser local storage.
- Admin credentials are bundled into the client.
- Customer routes are UI protections, not server authorization.
- The recovery screen is not connected to an email delivery service.

Before production use, replace the mock API and local session mechanism with a backend that provides proper password hashing, HTTP-only secure sessions or signed tokens, server-side authorization, validation, rate limiting, and account recovery.

## Contributing

1. Create a branch from `main`.
2. Keep changes focused and follow the existing component and CSS conventions.
3. Run `npm run lint` and `npm run build`.
4. Test customer login, cart operations, admin product/user flows, mobile layout, and both themes.
5. Open a pull request with a clear description, screenshots for UI changes, and validation steps.

Suggested commit format:

```text
feat: add product comparison
fix: preserve cart quantity after refresh
docs: update setup instructions
```
