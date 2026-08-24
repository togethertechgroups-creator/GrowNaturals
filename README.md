# Grow Naturals — Botanical Luxury E-Commerce Platform (Phase 1)

Welcome to **Grow Naturals**, an elevated botanical luxury nursery, artisanal pottery, and landscape architecture storefront built with Next.js 14 App Router, TypeScript, Prisma ORM, Framer Motion, and pure custom CSS design tokens.

---

## 🌿 Getting Started

### 1. Install Dependencies
```bash
npm install
```

### 2. Configure Environment Variables
Copy `.env.example` to `.env`:
```bash
cp .env.example .env
```
Key variables:
- `DATABASE_URL`: `file:./dev.db` (SQLite default for instant local execution) or your PostgreSQL URL.
- `NEXT_PUBLIC_RAZORPAY_KEY_ID`: Razorpay key (defaults to test mode `rzp_test_GrowNaturals2026`).
- `RAZORPAY_KEY_SECRET`: Razorpay secret for signature verification.
- `ANTHROPIC_API_KEY`: Anthropic Claude Vision API key for Plant Doctor AI (optional; smart botanical expert engine runs seamlessly if omitted).
- `JWT_SECRET`: Secret for customer session cookies.

### 3. Initialize & Seed Database
```bash
npx prisma db push
npx tsx prisma/seed.ts
```

### 4. Run Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 📁 Where to Drop Real Assets & Copy

| Asset Type | Target Directory | Description / Guidelines |
|------------|------------------|--------------------------|
| **Brand Logos & Banners** | `/public/assets/brand/` | Drop `logo-primary.svg`, `logo-white.svg`, `favicon.ico`, and `hero-bg.jpg`. See `public/assets/brand/README.md`. |
| **Product Photos** | `/public/assets/products/` | Drop 1:1 or 4:5 high-res photos named `[category]-[slug]-[index].jpg`. See `public/assets/products/README.md`. |
| **Catalog & Product Data** | `prisma/seed.ts` | Edit seed file to add or update real product pricing, botanical specs, and SKUs. |

---

## 🌟 Key Features & Site Map

- **Home (`/`)**: Asymmetric botanical hero, curated disciplines, dual flagship feature showcase, bestselling botanicals, landscape portfolio preview, and testimonials.
- **Signature Plant Quiz (`/quiz`)**: 5-step guided plant finder with Framer Motion slide transitions, animated progress meter, and personalized catalog recommendations.
- **Signature Plant Doctor (`/plant-doctor`)**: Drag-and-drop leaf photo diagnosis powered by Claude Vision AI (with offline botanical symptom fallback), structured recovery regimens, and direct product solutions.
- **Catalog & Categories (`/products`, `/category/[slug]`)**: Multi-faceted filterable product grid (light, care difficulty, pet safety, price, search, and sorting).
- **Product Details (`/products/[slug]`)**: Interactive image gallery, variant switcher, care matrix badges, tabbed provenance & care guides, and related botanicals.
- **Landscaping Services & Gallery (`/services`, `/gallery`)**: Architectural 3D design, estate maintenance overview, filterable project case studies with modal previews.
- **Cart & Wishlist (`/cart`, `/wishlist`)**: Slide-in Cart Drawer + Full Cart page with free delivery progress bar and coupon support (`BOTANICAL10`, `GROW20`).
- **Checkout & Payments (`/checkout`)**: Guest + Customer checkout, saved address management, Razorpay payment gateway integration, and order confirmation receipt (`/order-confirmation/[id]`).
- **Customer Account (`/account`, `/login`, `/register`, `/track-order`)**: Order history with 4-stage visual fulfillment status timeline.
- **Admin Portal Teaser (`/admin`)**: Styled Phase 2 ERP Coming Soon page with lock icon and module previews.
