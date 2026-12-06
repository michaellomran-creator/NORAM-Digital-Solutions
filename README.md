# NORAM DIGITAL SOLUTIONS — Official Website

Full-stack web application for **NORAM DIGITAL SOLUTIONS**, built with React, TypeScript, Tailwind CSS v4, Motion, GSAP ScrollTrigger, Lenis, Three.js, and an Express + SQLite backend API.

## Architecture Overview

- **Frontend (`src/`)**:
  - Multi-page React Router application covering Home (`/`), About (`/about`), Services (`/services`), all six Service Detail pages (`/services/:slug`), Industries (`/industries`), Portfolio (`/portfolio`), Contact (`/contact`), Privacy Policy (`/privacy`), and Terms of Service (`/terms`).
  - Interactive Three.js architectural lattice hero (`src/components/HeroCanvas.tsx`), GSAP ScrollTrigger stage timeline, Motion UI transitions, magnetic cursor-responsive buttons, and `prefers-reduced-motion` accessibility support.
  - Per-route SEO metadata, canonical URLs, Open Graph tags, `robots.txt`, and `sitemap.xml`.
- **Backend (`server/`)**:
  - Express API (`server/index.js`) with `POST /api/contact` and `GET /api/health`.
  - Server-side input validation (`server/validation.js`), honeypot spam filtering, IP rate limiting, duplicate-submission prevention, and SQLite persistence via Node's built-in `node:sqlite` (`server/db.js`).
  - Optional SMTP email notification via `nodemailer` when configured in `.env`.

## Editable Company Configuration

All company contact details and social links live in one central file:

- `src/config/company.ts` — Set verified `email`, `phone`, `whatsappNumber`, `address`, and `socialLinks`. Optional fields left as `null` are automatically omitted from the UI so placeholder contact information is never published.
- `src/data/projects.ts` — Add verified screenshots (`imageUrl`) and live URLs (`liveUrl`) as project materials become available.
- `src/data/testimonials.ts` — Add verified client quotes when available; the Testimonials section stays hidden while empty.

## Local Development

```bash
npm install
npm run dev
```

- Frontend runs on `http://localhost:5173` (proxying `/api/*` to the backend).
- Backend API runs on `http://localhost:3001`.

## Production Build & Start

```bash
npm run build
NODE_ENV=production npm start
```
