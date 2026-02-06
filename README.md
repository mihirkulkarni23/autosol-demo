# Autosol Visual Mockup

Modern, responsive redesign concept for Autosol.com demonstrating what's possible with contemporary e-commerce technology. Built as a **visual demonstration only**—not a full e-commerce implementation.

## Live Demo

After deployment to Vercel, your live URL will be available in the Vercel dashboard (e.g. `https://autosol-demo.vercel.app`).

## Tech Stack

- **Framework:** Next.js 16 with App Router
- **Language:** TypeScript
- **Styling:** Tailwind CSS v4
- **Components:** shadcn-style UI (Radix primitives + CVA)
- **Fonts:** Inter (body), Playfair Display (headlines)
- **Icons:** Lucide React
- **Deployment:** Vercel-ready

## Key Features Demonstrated

- Mobile-responsive design
- Customer reviews with star ratings
- Quick add / Add to cart CTAs
- Category filtering and sort
- Heritage-focused brand storytelling
- Trust badges and email capture
- Optimized images via `next/image` (placeholder images used; replace with real Autosol assets)

## Pages Included

1. **Homepage** (`/`) – Hero, trust bar, featured products, heritage section, testimonials, email capture
2. **Category** (`/category/all-products`, `/category/metal-polish`, etc.) – Filters, sort, product grid
3. **Product** (`/product/[id]`) – Gallery, info, trust badges, tabs, reviews, related products
4. **About** (`/about`), **Contact** (`/contact`), **Cart** (`/cart`) – Stub pages for nav

## Setup

```bash
cd autosol-demo
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Build & Deploy

```bash
npm run build
npm run start   # test production locally
```

Deploy to Vercel:

```bash
npx vercel
# or connect your repo in the Vercel dashboard
```

## Project Structure

```
app/                  # App Router pages
components/
  layout/             # Header, Footer, AnnouncementBar
  home/               # Hero, TrustBar, ProductGrid, Heritage, Testimonials, EmailCapture
  category/           # BreadcrumbNav, FilterSidebar, SortDropdown, ProductCard
  product/            # ProductGallery, ProductInfo, TrustBadges, ProductTabs, ReviewsSection, RelatedProducts
  shared/             # StarRating
  ui/                 # Button, Card, Badge, Input, Select, Tabs, Slider, Dialog, Separator
lib/
  mockData.ts         # Products and reviews (static mock)
  utils.ts            # cn() for classnames
```

## Notes

- Uses **mock data** only; no backend or cart persistence.
- Product images use [placehold.co](https://placehold.co) placeholders. Replace with real Autosol product images in `lib/mockData.ts` and add paths to `public/images/products/` or keep using optimized remote URLs.
- For production, add real product images, connect to a CMS or API, and implement cart/checkout as needed.

## Future Enhancements (Full Build)

- Full product catalog and search
- Shopping cart and checkout
- Customer accounts
- Admin dashboard
- Email marketing integration
- Analytics and A/B testing

---

**Built from CURSOR-INSTRUCTIONS.md – Autosol Next.js Visual Mockup**
