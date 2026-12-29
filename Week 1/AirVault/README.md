# AirVault — MERN Stack (Week 1)

This project covers **Task 1** and **Task 2** inside a clean MERN stack structure:

- **Task 1 — Common Layout Components:** Reusable responsive Tailwind UI components (`Header`, `Footer`, `Button`, `Input`, `Modal`, `StickyCallButton`)
- **Task 2 — Setup and Authentication:**
  - **Frontend:** Organized React workspace with **Public Website**, **User Panel**, **Web Admin**, and **Shared UI**
  - **Backend:** Express server, MongoDB connection (Mongoose), CORS, rate limiter, `User` model, register/login endpoints, JWT session handling, and health check

## Project Structure

```text
AirVault/
├── .gitignore
├── package.json
├── README.md
├── client/
│   ├── .env.example
│   ├── index.html
│   ├── package.json
│   ├── postcss.config.js
│   ├── tailwind.config.js
│   ├── vite.config.js
│   └── src/
│       ├── index.css
│       ├── main.jsx
│       ├── App.jsx
│       ├── context/
│       │   └── AuthContext.jsx        # JWT auth state, login/register/logout/me
│       ├── services/
│       │   └── api.js                 # Fetch wrapper with Bearer token handling
│       ├── shared-ui/                 # Task 1 reusable components + route guard
│       │   ├── Button.jsx
│       │   ├── Footer.jsx
│       │   ├── Header.jsx
│       │   ├── Input.jsx
│       │   ├── Modal.jsx
│       │   ├── ProtectedRoute.jsx
│       │   ├── StickyCallButton.jsx
│       │   └── index.js
│       ├── public-website/            # Public pages + Login & Register
│       │   ├── constants.js
│       │   ├── PublicLayout.jsx
│       │   ├── HomePage.jsx
│       │   ├── ServicesPage.jsx
│       │   ├── AboutPage.jsx
│       │   ├── ContactPage.jsx
│       │   ├── LoginPage.jsx
│       │   ├── RegisterPage.jsx
│       │   └── index.js
│       ├── user-panel/                # Authenticated member workspace
│       │   ├── UserLayout.jsx
│       │   ├── UserDashboardPage.jsx
│       │   ├── UserProfilePage.jsx
│       │   └── index.js
│       └── web-admin/                 # Admin-only workspace
│           ├── AdminLayout.jsx
│           ├── AdminDashboardPage.jsx
│           ├── AdminUsersPage.jsx
│           └── index.js
└── server/
    ├── .env.example
    ├── package.json
    ├── server.js
    ├── config/
    │   └── db.js                      # MongoDB connection & health status helper
    ├── controllers/
    │   ├── adminController.js         # Admin users listing
    │   └── authController.js          # Register, login, current user (me)
    ├── middleware/
    │   ├── authMiddleware.js          # JWT protect & role-based authorize
    │   ├── errorMiddleware.js         # 404 & centralized error handler
    │   └── rateLimiter.js             # General API & stricter auth limiters
    ├── models/
    │   └── User.js                    # Mongoose User schema with bcrypt hashing
    ├── routes/
    │   ├── adminRoutes.js
    │   └── authRoutes.js
    └── scripts/
        └── seedAdmin.js               # CLI helper to create/promote an admin user
```

## Task 1: Shared UI Components (`client/src/shared-ui/`)

| Component | Description |
| --- | --- |
| `Header` | Responsive navbar with logo, optional workspace badge, `NavLink` routes, mobile hamburger menu, and custom action slots |
| `Footer` | Brand footer with quick links and Guildford ABN details |
| `StickyCallButton` | Floating bottom-right `tel:` call button |
| `Button` | Reusable button supporting `primary`, `secondary`, `outline`, `danger` variants, `loading`, and `label`/`children` |
| `Input` | Accessible input with label, required marker, helper text, and error display |
| `Modal` | Responsive dialog with Escape key, backdrop click, and body scroll lock |
| `ProtectedRoute` | Redirects unauthenticated visitors to `/login` and enforces `allowedRoles` for Web Admin |

## Task 2: Backend API Endpoints

| Method | Endpoint | Access | Description |
| --- | --- | --- | --- |
| `GET` | `/api/health` | Public | Server status, uptime, timestamp, and MongoDB connection state |
| `POST` | `/api/auth/register` | Public (rate-limited) | Register a new `user` account and return JWT + safe user object |
| `POST` | `/api/auth/login` | Public (rate-limited) | Authenticate user and return JWT + safe user object |
| `GET` | `/api/auth/me` | Authenticated | Return the currently logged-in user from MongoDB |
| `GET` | `/api/admin/users` | Admin only | List registered users for the Web Admin panel |

## Frontend Workspace Routes

- **Public Website:** `/`, `/services`, `/about`, `/contact`, `/login`, `/register`
- **User Panel (authenticated):** `/dashboard`, `/dashboard/profile`
- **Web Admin (`admin` role only):** `/admin`, `/admin/users`

## Setup & Run

```bash
# 1. Install client and server dependencies
npm run install:all

# 2. Configure environment files
cp client/.env.example client/.env
cp server/.env.example server/.env
# Edit server/.env to set your MONGO_URI and a strong JWT_SECRET

# 3. Start backend server (http://localhost:5000)
npm run server

# 4. Start frontend dev server (http://localhost:5173)
npm run client

# 5. Build frontend for production
npm run build
```

### Creating an Admin Account

Public registration always assigns the `user` role for security. To create or promote an admin account (after setting `MONGO_URI`, `ADMIN_NAME`, `ADMIN_EMAIL`, and `ADMIN_PASSWORD` in `server/.env`):

```bash
npm run seed:admin
```

> Update the Guildford ABN, phone, email, and address placeholders in `client/src/public-website/constants.js` once real business details are available.
