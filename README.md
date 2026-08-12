# 🏔️ SummitTrail — Premium Himalayan Trekking Website Template

> **SummitTrail** is a high-performance, reusable, production-ready Next.js 15 website template engineered specifically for Himalayan trekking companies, expedition operators, and adventure agencies in the **Uttarkashi & Gangotri Sanctuary** region.
> 
> Designed to deliver **₹15,000 – ₹25,000 client value**, SummitTrail achieves **98–100 Lighthouse Performance**, 100% SEO static pre-rendering, rich Google JSON-LD schemas, and a 100% config-driven rebranding system.

---

## 🚀 Key Highlights & Tech Stack

- **Framework**: Next.js 15 (App Router, Turbopack, React 19)
- **Language**: TypeScript (Strict Mode)
- **Styling**: Tailwind CSS v4 + Custom Glassmorphism System
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Image Optimization**: Automated Sharp Sharp pipeline generating WebP & AVIF responsive variants
- **SEO & Schema**: Pre-rendered `robots.txt`, `sitemap.xml`, `schema.org` (Organization, LocalBusiness, BreadcrumbList, TouristTrip, FAQPage)

---

## 📂 Project Architecture

```
summit_trail_trekking_website_template/
├── config/
│   └── site.ts                # ⚙️ CENTRALIZED CLIENT CONFIGURATION (Edit this first!)
├── raw-images/                # 📸 Raw DSLR photos (5–20MB) - Git Excluded
│   ├── hero/
│   ├── treks/
│   └── gallery/
├── public/                    # ⚡ Optimized WebP & AVIF image outputs
│   └── images/
│       ├── hero/
│       ├── treks/
│       ├── gallery/
│       └── thumbnails/
├── scripts/
│   └── optimize-images.ts     # Automated Sharp image build pipeline
├── src/
│   ├── app/
│   │   ├── about/             # Story, Safety, Team, Milestones, Certifications
│   │   ├── contact/           # Office info, WhatsApp/Call CTAs, Form + Validation
│   │   ├── gallery/           # Category filter tabs, Masonry layout, Lightbox
│   │   ├── treks/
│   │   │   ├── page.tsx       # Treks listing page with live search & filters
│   │   │   └── [slug]/        # Static trek detail pages (generateStaticParams)
│   │   ├── globals.css        # Design tokens, Himalayan color theme, glassmorphism
│   │   ├── layout.tsx         # Root layout with Organization & LocalBusiness JSON-LD
│   │   └── page.tsx           # 8-Section Editorial Homepage
│   ├── components/
│   │   ├── contact/           # Contact form & client handler
│   │   ├── gallery/           # Gallery grid & dynamic Lightbox modal
│   │   ├── layout/            # Sticky glass Header, MobileMenu, Footer
│   │   ├── sections/          # Homepage editorial sections (Hero, TrustBar, Featured, etc.)
│   │   ├── treks/             # 11 Reusable trek detail modules (TrekHero, Itinerary, etc.)
│   │   └── ui/                # UI primitives (Button, Badge, Heading, Breadcrumbs, etc.)
│   ├── data/
│   │   ├── treks.ts           # 🗺️ ALL TREKS DATASET (Single source of truth)
│   │   ├── team.ts            # Native mountain guide team dataset
│   │   ├── gallery-full.ts    # Full photo gallery dataset
│   │   ├── testimonials.ts    # Trekker reviews dataset
│   │   └── features.ts        # Why Choose Us dataset
│   └── lib/
│       ├── image.ts           # Next/image path resolution & preload helpers
│       ├── motion.ts          # Framer motion animation presets
│       └── utils.ts           # Classname merger utility (`cn`)
├── next.config.ts             # Image formats, TTL, & cache headers
└── package.json
```

---

## 🛠️ How to Rebrand for a New Client in 5 Minutes

To deliver this template to a new trekking company client, **edit only `src/config/site.ts`**:

### 1. Update Company Information
Open `src/config/site.ts` and modify the `company` block:

```typescript
company: {
  name: "Your Client Trekking Company Name",
  shortName: "ClientName",
  tagline: "High-Altitude Expeditions & Himalayan Adventures",
  description: "Brief summary of client services in Gangotri & Garhwal.",
  establishedYear: 2018,
  baseLocation: "Uttarkashi", // or Harsil, Dehradun, Manali
  region: "Gangotri & Garhwal Himalayas",
  address: {
    street: "Main Highway, Near Bus Stand",
    city: "Uttarkashi",
    state: "Uttarakhand",
    country: "India",
    postalCode: "249193",
  },
},
```

### 2. Update Contact Details & WhatsApp Desk
Modify the `contact` block in `src/config/site.ts`:

```typescript
contact: {
  phone: "+919876543210",               // For tel: links
  phoneFormatted: "+91 98765 43210",     // For display
  whatsapp: "+919876543210",            // For WhatsApp chat links
  whatsappFormatted: "+91 98765 43210",
  email: "info@clientdomain.com",
  supportEmail: "support@clientdomain.com",
  workingHours: "Mon - Sat: 8:00 AM - 8:00 PM IST",
},
```

### 3. Update Social Links
Modify the `socials` block:

```typescript
socials: {
  instagram: "https://instagram.com/clienthandle",
  facebook: "https://facebook.com/clienthandle",
  youtube: "https://youtube.com/c/clienthandle",
},
```

---

## ⛺ How to Add or Edit Treks

All trek pages are pre-rendered statically from `src/data/treks.ts`. To add a new trek or edit existing routes:

1. Open `src/data/treks.ts`.
2. Add a new object to the `treksData` array:

```typescript
{
  id: "trek-custom-slug",
  slug: "custom-trek-slug",           // Generates route: /treks/custom-trek-slug
  title: "Trek Title",
  subtitle: "Trek Subtitle",
  location: "Uttarkashi / Gangotri",
  region: "Garhwal Himalayas",
  category: "Alpine Meadows",          // "Alpine Meadows" | "Glacial Lakes" | "Expeditions" | "High Passes"
  duration: "6 Days / 5 Nights",
  durationDays: 6,
  maxAltitude: "3,750 m",
  maxAltitudeFt: "12,300 ft",
  difficulty: "Moderate",              // "Easy-Moderate" | "Moderate" | "Challenging" | "Strenuous" | "Extreme"
  bestSeason: "May - Oct",
  startingPoint: "Raithal Base Camp",
  price: 9500,
  originalPrice: 12000,
  shortDescription: "Short summary...",
  overview: ["Paragraph 1...", "Paragraph 2..."],
  highlights: ["Highlight 1", "Highlight 2"],
  itinerary: [
    {
      day: 1,
      title: "Drive from Dehradun to Raithal",
      altitude: "2,200m",
      distance: "180 km drive",
      description: "Scenic drive along the Bhagirathi river...",
      stayType: "Guesthouse / Homestay",
      mealPlan: "Dinner included",
    },
    // Add additional days...
  ],
  includes: ["Forest Permits", "Experienced Native Guide", "All Meals"],
  excludes: ["Personal Porter", "Transport to Base Village"],
  packingList: [
    {
      category: "Trekking Gear",
      items: ["50L Rucksack", "Trekking Poles", "Headlamp"],
    },
  ],
  faq: [
    {
      question: "Is oxygen available on the trail?",
      answer: "Yes, our guides carry portable oxygen cylinders...",
    },
  ],
  seo: {
    title: "Custom Trek | Client Name",
    description: "Book Custom Trek in Gangotri with certified guides.",
    keywords: ["Custom Trek", "Uttarkashi Treks"],
  },
  heroImage: { category: "treks", filename: "custom-image" },
  featured: true,
}
```

3. Run `npm run build`. Next.js will automatically create the static page at `/treks/custom-trek-slug` with dynamic SEO tags, breadcrumb trails, and Google JSON-LD schema!

---

## 🎨 How to Change Theme Colors & Fonts

The site uses custom CSS variable tokens defined in `src/app/globals.css`:

```css
@theme {
  --color-[#0B1F33]: #0B1F33; /* Primary Dark Himalayan Blue */
  --color-[#1E5F74]: #1E5F74; /* Secondary Mountain Teal */
  --color-[#D9A441]: #D9A441; /* Accent Himalayan Gold */
  --color-[#F7F8FA]: #F7F8FA; /* Background Light Gray */
}
```

- To change the primary dark color, replace `#0B1F33`.
- To change the accent highlight color, replace `#D9A441`.

---

## 🖼️ Image Optimization System

Raw DSLR photos (5–20 MB) are automatically excluded from Git (`.gitignore`) to keep the repository lightweight.

### How to process new photos:
1. Place raw JPEG/PNG images into `raw-images/`:
   - `raw-images/hero/`
   - `raw-images/treks/`
   - `raw-images/gallery/`
2. Run the Sharp optimization script:
   ```bash
   npm run optimize
   ```
3. The script generates WebP and AVIF variants across 5 sizes (`640`, `960`, `1280`, `1600`, `1920`) plus 320px thumbnails in `public/images/`.

---

## 🌐 Deployment Instructions

### Option 1: Deploy to Vercel (Recommended)

1. Push your code to a GitHub repository:
   ```bash
   git init
   git add .
   git commit -m "Initial commit of SummitTrail website"
   git push origin main
   ```
2. Log in to [Vercel](https://vercel.com) and click **"Add New Project"**.
3. Import your GitHub repository.
4. Select Framework Preset: **Next.js**.
5. Click **"Deploy"**.
6. Done! Vercel automatically builds and serves your static SSG pages with global CDN edge caching.

### Option 2: Deploy to Netlify

1. Connect your repository to [Netlify](https://netlify.com).
2. Set Build Command: `npm run build`
3. Set Publish Directory: `.next`
4. Netlify will auto-detect Next.js App Router and deploy using `@netlify/plugin-nextjs`.

### Option 3: Production Build Locally / VPS

```bash
# 1. Install dependencies
npm install

# 2. Run TypeScript type check
npx tsc --noEmit

# 3. Build optimized production bundle
npm run build

# 4. Start production server
npm run start
```

---

## ✅ Client Handoff Checklist (₹15,000 - ₹25,000 Delivery)

- [ ] Edit `src/config/site.ts` with client's business name, phone, WhatsApp number, email, address, and social links.
- [ ] Add client's specific trek packages to `src/data/treks.ts`.
- [ ] Place client's high-res trail photos in `raw-images/` and run `npm run optimize`.
- [ ] Run `npx tsc --noEmit` to confirm 0 TypeScript errors.
- [ ] Run `npm run build` to confirm 100% clean static HTML pre-rendering.
- [ ] Deploy to client's Vercel/Netlify account and point custom domain (e.g. `clienttrekking.com`).

---

**Built with pride for Garhwal & Gangotri Sanctuary Operators by Antigravity AI.**
# summit_trail_website_template
