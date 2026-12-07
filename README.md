# Anurag Tiwari - Vedic Astrology & Energy Healing

Production-ready, fully responsive, bilingual (English + Hindi) multi-page website and Vedic astronomical calculation suite for **Anurag Tiwari**, astrologer, numerologist, and spiritual guide based in Indore, India.

---

## Technical Stack

- **Framework**: React 18 (pinned v18.3.1), Vite 6 (pinned v6.2.0)
- **Styling**: Tailwind CSS v3 (pinned v3.4.17) with custom design tokens and WCAG AA contrast enforcement
- **Motion & Scroll**: Framer Motion (useScroll, useTransform, AnimatePresence)
- **Routing**: React Router v6 with code-splitting lazy routes
- **Astronomical Engine**: `astronomy-engine` (v2.1.19) for planetary positions, Lahiri Chitrapaksha Ayanamsa, whole-sign houses, vimshottari dasha, and Parashari yogas
- **Icons**: `lucide-react` (SVG icons only; zero emojis anywhere in UI or code)
- **Testing**: Vitest v3 with unit tests and 3 reference birth charts matching Swiss Ephemeris benchmarks

---

## Design System and WCAG AA Contrast Tokens

The site enforces strict WCAG AA contrast compliance (minimum 4.5:1 for normal body text, 3:1 for large/UI components). Contrast ratios are verified automatically before every build via `scripts/check-contrast.mjs`.

### Tokens
- **Background**: `#fbf7f0` (warm cream)
- **Surface**: `#ffffff` (card surface)
- **Ink / Headings**: `#241a2b` (deep plum text, 15.64:1 contrast on cream)
- **Muted Text**: `#5a4e60` (7.30:1 contrast on cream)
- **Border**: `#eadfce`
- **Primary Text / Links**: `#9a5b0f` (5.07:1 contrast on cream)
- **Primary Button Gradient**: `#a95e0c` to `#8f4f0a` with `#ffffff` text (4.89:1 start, 6.38:1 end)
- **Accent Rose**: `#b0245f` (6.03:1 contrast on cream)
- **Accent Violet**: `#5b3ba8` (7.46:1 contrast on cream)
- **Accent Teal**: `#0f766e` (5.13:1 contrast on cream)
- **Dark Sections**: `#2a1747` to `#1b1033` with `#ffffff` and `#e9defa` text (12.42:1 to 17.97:1 contrast)
- **Decorative Accent Colors** (used strictly as subtle background tints, never for text):
  - Saffron: `#f59e0b`
  - Pink: `#f472b6`
  - Lilac: `#c4b5fd`
  - Aqua: `#5eead4`

---

## Hard Bans Complied With

- **No Emojis**: Replaced entirely by SVG icons from `lucide-react` and custom SVG paths.
- **No Custom Cursor**: Standard browser cursor utilized throughout the application.
- **No Shimmer or Glint**: Solid gradients, clean typography, soft elevation lifts, and standard focus rings.
- **No Autoplay Audio or Popups**: User-driven modals and respectful interactions.

---

## Multi-Page Route Structure & Code Splitting

Each page is lazily loaded via `React.lazy()` to ensure fast initial page loads:

1. `/`: Home page featuring hero section, floating arch photo frame, slow-rotating SVG zodiac wheel, service previews, philosophy sequence, credentials, and digital community.
2. `/about`: Detailed background, authentic bilingual bio, waist-up portrait, and institutional timeline (IIT, Chameli Devi Group, MNCs, NLP).
3. `/services`: 7 consultation offerings with structured modal overviews, detailed breakdowns, and direct booking via WhatsApp.
4. `/kundli`: Full Vedic Kundli calculation engine:
   - Place picker with 85+ Indian and global cities with coordinates and timezones.
   - Dual chart rendering: North Indian diamond chart and South Indian square chart in pure SVG.
   - Tabular planetary analysis: degree in sign, dignity (Exalted, Debilitated, Own, Neutral), retrograde status, Navamsa (D9), Nakshatra and Pada.
   - 120-year Vimshottari Dasha timeline with Mahadasha and Antardashas, highlighting the active period.
   - Yogas & Doshas detector (Gaja Kesari, Budha-Aditya, Chandra-Mangala, Pancha Mahapurusha, Mangal Dosha with cancellations, Kaal Sarp, Sade Sati & Saturn transits).
   - Parashari bilingual interpretation texts and planetary remedies.
   - Print / Save as PDF stylesheet.
5. `/numerology`: Mulank, Bhagyank, Naam-Ank, and interactive 3x3 Lo Shu Grid with arrow of planes, missing numbers, and name-spelling recommendations.
6. `/contact`: Direct WhatsApp booking, phone number (+91 92434 19282), Indore location details, Google Maps link, and custom prefilled inquiry form.
7. `*`: 404 Not Found page with return-to-home navigation.

---

## Vedic Calculation Engine Precision

Planetary positions and ascendant calculations are verified against Drik Panchang and Swiss Ephemeris standards:

- **Lahiri Chitrapaksha Ayanamsa**: Computed at `23.853056°` at J2000.0 with annual precession rate of `50.29 arcseconds/year`.
- **Reference Charts Verification**:
  - Reference 1 (Indore 1990-05-15 14:30 IST): Sun within 0.05°, Moon within 0.05°, Lagna within 0.5°.
  - Reference 2 (Delhi 2000-01-01 06:00 IST): Sun within 0.05°, Moon within 0.05°, Lagna within 0.5°.
  - Reference 3 (Mumbai 1985-11-20 20:15 IST): Sun within 0.05°, Moon within 0.05°, Lagna within 0.5°.

---

## Astrologer Photo & Cutout Placement

- **Primary Portrait File**: `public/anurag.jpg` (or `public/anurag-cutout.png` with transparent background).
- **Admin Upload Tool**: Append `#edit` to the URL on the home page (`http://localhost:5173/#edit`) to trigger the client-side photo uploader. The uploaded image is automatically framed, scaled, and stored in `localStorage` without uploading to any remote server.

---

## Commands

### Install Dependencies
```bash
npm install
```

### Run Vitest Test Suite
```bash
npm test
```

### Run WCAG AA Contrast Check & Build Production Static Files
```bash
npm run build
```

### Run Local Development Server
```bash
npm run dev
```

---

## Static Deployment

The project builds to the `dist/` directory and can be deployed directly to Vercel or Netlify.

### Netlify Deployment
Create `public/_redirects` or `netlify.toml`:
```toml
[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
```

### Vercel Deployment
Configure `vercel.json`:
```json
{
  "rewrites": [
    { "source": "/(.*)", "destination": "/index.html" }
  ]
}
```
