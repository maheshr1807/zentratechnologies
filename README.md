# Zentra Technologies — Full-Stack Agency Website & CMS

**Tagline:** *Innovation That Drives Growth.*

A production-ready full-stack software company website, portfolio showcase, lead-capture platform, and private administrative CMS built for **Zentra Technologies** serving Indian and international clients.

---

## Tech Stack

- **Frontend:** React.js (Vite), Tailwind CSS, React Router, Lucide Icons
- **Backend:** Node.js, Express.js (REST API)
- **Database:** MongoDB with Mongoose ODM
- **Authentication & Security:** `bcryptjs` password hashing, JWT in HTTP-only cookies, `helmet`, `cors` origin allowlist, `express-rate-limit`, `hpp`, request sanitization against NoSQL injection, `express-validator`, Multer image validation, and SHA-256 hashed single-use password reset tokens via Nodemailer.

---

## Project Structure

```text
zentra-technologies/
├── backend/
│   ├── src/
│   │   ├── config/          # Environment validation & MongoDB connection
│   │   ├── controllers/     # Auth, Dashboard, CRUD, Media, Settings controllers
│   │   ├── middleware/      # protectAdmin, rateLimiters, sanitize, upload, errorHandler
│   │   ├── models/          # Admin, Service, Project, Pricing, Testimonial, Blog, Enquiry, WebsiteSettings, Media
│   │   ├── routes/          # Express REST route definitions + input validators
│   │   ├── scripts/         # seed.js initial admin & agency content seeder
│   │   ├── utils/           # ApiError, asyncHandler, slugify, email, defaultContent
│   │   ├── app.js           # Express app configuration & middleware pipeline
│   │   └── server.js        # Server bootstrap & graceful shutdown
│   ├── tests/               # Automated backend API & security integration tests
│   ├── uploads/             # Uploaded image assets
│   ├── .env.example
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/      # Layout (Navbar, Footer, AdminLayout), ImagePicker, SeoHead, Modals
│   │   ├── context/         # AuthContext (cookie session), SettingsContext (CMS + INR/USD toggle)
│   │   ├── pages/
│   │   │   ├── public/      # Home, About, Services, Portfolio, Pricing, Testimonials, Blog, Contact, Legal
│   │   │   └── admin/       # Login, Forgot/Reset Password, Analytics, CRUD Managers, Media, CMS/SEO/Legal
│   │   ├── services/        # Centralized fetch API client (credentials: 'include')
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── .env.example
│   ├── tailwind.config.js
│   └── package.json
└── README.md
```

---

## Public Website Pages

1. **Home (`/`)** — Midnight Navy hero, company introduction & metrics, featured services, why choose us, featured projects with modal case studies, testimonials, CTA banner, and footer.
2. **About Us (`/about`)** — Agency story, mission, vision, core values, and stats.
3. **Services (`/services`)** — Website Development, Full Stack Development, UI/UX Design, Meta Ads Management, Video Editing, and Digital Marketing (with INR/USD starting indicators).
4. **Portfolio / Projects (`/portfolio`, `/projects`)** — Category filters, project cards, and interactive case-study modals.
5. **Pricing (`/pricing`)** — Interactive INR (₹) / USD ($) currency switcher and transparent tiers.
6. **Testimonials (`/testimonials`)** — Client reviews with star ratings and project references.
7. **Blog (`/blog`, `/blog/:slug`)** — Searchable, category-filtered articles with SEO metadata.
8. **Contact Us (`/contact`)** — Validated enquiry form saved to MongoDB with honeypot anti-spam and IP rate limiting.
9. **Privacy Policy (`/privacy-policy`)** — Editable Indian digital services draft template with review disclaimer.
10. **Terms and Conditions (`/terms-and-conditions`)** — Editable agency terms draft template with review disclaimer.
11. **Copyright Policy (`/copyright-policy`)** — Editable intellectual property draft template with review disclaimer.

---

## Admin Panel & Security Features

- **Private Admin Login (`/admin/login`)**: Single authorized administrator; no public signup endpoint exists.
- **HTTP-Only Cookie Auth**: JWT tokens are stored strictly in HTTP-only cookies (never `localStorage`) and verified server-side via `protectAdmin`.
- **Brute-Force Protection**: Login rate limiting + account temporary lock after repeated failed attempts.
- **Secure Password Recovery (`/admin/forgot-password` & `/admin/reset-password/:token`)**:
  - Never reveals whether an email address exists.
  - Generates a 32-byte cryptographically random token and stores only its SHA-256 hash in MongoDB with a 15-minute expiration.
  - Verifies token before allowing reset and invalidates the token immediately after use.
- **Full Content Management**:
  - Analytics dashboard (counts, enquiries by service, recent leads)
  - Full CRUD for Services, Portfolio Projects, Pricing Plans, Testimonials, and Blog Posts
  - Contact Enquiries inbox (filter by status, update status, save internal notes, delete)
  - Media Library (upload JPEG/PNG/WebP/GIF images, copy URL, delete)
  - CMS editor for Home/About copy, Contact info, Social Media links, per-page SEO titles & meta descriptions, and editable Legal Pages.

---

## Local Setup & Installation

### Prerequisites
- **Node.js** v20+ and **npm**
- **MongoDB** (Local MongoDB Community Server or MongoDB Atlas URI)

### 1. Configure Backend
```bash
cd backend
cp .env.example .env
npm install
```
Edit `backend/.env` and set strong values for:
- `MONGODB_URI`
- `JWT_SECRET` (minimum 32 random characters; generate with `node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"`)
- `ADMIN_EMAIL` and `ADMIN_PASSWORD` (used by the initial seeding script)
- `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, `EMAIL_FROM` (for password reset emails)

### 2. Seed Initial Admin & Sample Agency Data
```bash
cd backend
npm run seed
```
> **Note:** Never hardcode credentials in source files. Rotate `ADMIN_PASSWORD` after initial setup if desired via **Admin Panel → CMS, SEO & Legal → Security & Password**.

### 3. Configure Frontend
```bash
cd frontend
cp .env.example .env
npm install
```

### 4. Run Development Servers
Start backend (`http://localhost:5000`):
```bash
cd backend
npm run dev
```

Start frontend (`http://localhost:5173`):
```bash
cd frontend
npm run dev
```
Vite automatically proxies `/api` and `/uploads` requests to `http://localhost:5000` during local development.

---

## Running Automated Tests

The backend includes an automated integration test suite covering auth, HTTP-only cookies, password recovery token hashing & single-use invalidation, full CRUD, enquiry spam protection, and file upload validation:

```bash
cd backend
npm test
```
*(Note: `backend/tests/api.test.js` uses `mongodb-memory-server`. If running on a machine with an existing local `mongod` binary and offline network, set `MONGOMS_SYSTEM_BINARY` to your `mongod` executable path.)*

---

## Production Deployment Checklist

1. **Database**: Provision MongoDB Atlas (or secured MongoDB instance) and set `MONGODB_URI`.
2. **Environment**:
   - Set `NODE_ENV=production`
   - Set `TRUST_PROXY=true` when running behind Nginx, Render, Railway, or Cloudflare
   - Set `JWT_SECRET` to a 64+ character random secret
   - Set `FRONTEND_URL` and `CORS_ORIGINS` to your production HTTPS origin(s)
   - Configure `COOKIE_SECURE=true` and `COOKIE_SAME_SITE=lax` (same-site subdomain/reverse proxy) or `none` (cross-origin HTTPS SPA + API)
   - Configure real transactional SMTP credentials (`SMTP_*`) for password recovery
3. **Frontend Build**:
   ```bash
   cd frontend
   npm run build
   ```
   Set `VITE_API_URL` and `VITE_UPLOADS_BASE_URL` if deploying the static `frontend/dist` bundle separately (e.g., Vercel / Netlify / Cloudflare Pages) from the Node/Express API (e.g., Render / Railway / VPS).
4. **Legal Review**: Before commercial launch, have qualified legal counsel review and replace all `[PLACEHOLDER]` fields in Privacy Policy, Terms & Conditions, and Copyright Policy.

