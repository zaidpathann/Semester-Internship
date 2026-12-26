# AirVault — Common Layout Components (MERN Stack)

Task 2 implementation: **Header, Footer, Button, Input, Modal, StickyCallButton** built with React, React Router, and Tailwind CSS inside a standard MERN folder structure.

- **API:** None (only a minimal Express health-check route `GET /api/health` is included in the server scaffold)
- **Styling:** Tailwind CSS (responsive across mobile and desktop)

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
│       └── components/
│           ├── Button.jsx
│           ├── Footer.jsx
│           ├── Header.jsx
│           ├── Input.jsx
│           ├── Modal.jsx
│           ├── StickyCallButton.jsx
│           └── index.js
└── server/
    ├── .env.example
    ├── package.json
    └── server.js
```

## Setup & Run

```bash
# 1. Install client and server dependencies
npm run install:all

# 2. (Optional) Copy env templates
cp client/.env.example client/.env
cp server/.env.example server/.env

# 3. Start frontend (http://localhost:5173)
npm run client

# 4. Start backend scaffold (http://localhost:5000)
npm run server

# 5. Build frontend for production
npm run build
```

## Shared Components

| Component | Description |
| --- | --- |
| `Header` | Responsive navbar with logo, `NavLink` routes, mobile hamburger menu, and optional CTA |
| `Footer` | Brand footer with navigation links and Guildford ABN details |
| `StickyCallButton` | Floating bottom-right `tel:` call button for mobile and desktop |
| `Button` | Primary button supporting `label` prop or `children` |
| `Input` | Accessible text input with label, required marker, and error display |
| `Modal` | Responsive dialog with Escape key, backdrop click, and scroll lock |

> Update the Guildford ABN, phone, email, and address placeholders in `client/src/App.jsx` (or pass them via props) once real business details are available.
