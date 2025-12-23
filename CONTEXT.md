# Astral - Project Context

> **Use this file to quickly onboard Claude (or any AI) to this project.**
> Just say: "Read the CONTEXT.md file in my astral project and familiarize yourself with the codebase."

---

## 🌟 Overview

**Astral** is a precision astrology web application targeting the "prosumer" audience — users who want professional-grade astrological tools (Draconic charts, karmic synastry, asteroid tracking) wrapped in a modern, elegant interface.

### Target Users
- Ages 25-40, interested in astrology beyond sun signs
- Want depth of professional software with modern UX
- Willing to pay for premium insights

### Differentiators
- Draconic chart support (soul's blueprint)
- Karmic synastry (relationship analysis)
- Educational approach — explains the "why" behind interpretations
- Beautiful, editorial design (not generic/playful)

---

## 🛠 Tech Stack

| Layer | Technology |
|-------|------------|
| Framework | Next.js 15 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS |
| Auth & Database | Supabase |
| Fonts | Cormorant Garamond (display), Inter (body) |
| Design System | "Editorial Luxury" — black/ivory/gold palette |

---

## 📁 Project Structure

```
c:\Users\memom\.gemini\antigravity\scratch\astral\
├── src/
│   ├── app/
│   │   ├── page.tsx              # Landing page
│   │   ├── layout.tsx            # Root layout with fonts
│   │   ├── globals.css           # Global styles & Tailwind
│   │   ├── signup/page.tsx       # Account creation
│   │   ├── login/page.tsx        # Sign in
│   │   ├── onboarding/page.tsx   # 4-step birth data wizard
│   │   ├── dashboard/page.tsx    # User dashboard
│   │   └── auth/callback/route.ts # Supabase auth callback
│   ├── components/
│   │   ├── Navigation.tsx        # Header nav
│   │   ├── HeroSection.tsx       # Landing hero
│   │   ├── FeaturesSection.tsx   # Feature grid (expandable)
│   │   ├── PhilosophySection.tsx # "We teach fluency" section
│   │   ├── PricingSection.tsx    # 3-tier pricing
│   │   ├── Footer.tsx            # Site footer
│   │   ├── NatalChart.tsx        # ⭐ SVG chart visualization
│   │   ├── ZodiacSelector.tsx    # Interactive sign picker
│   │   └── ConstellationBackground.tsx # Animated stars
│   ├── lib/
│   │   ├── astrology.ts          # Planet positions, aspects, Draconic math
│   │   ├── cities.ts             # 200+ cities with coords/timezones
│   │   └── supabase/             # Supabase client config
│   │       ├── client.ts         # Browser client
│   │       ├── server.ts         # Server client
│   │       └── middleware.ts     # Auth middleware
│   └── types/
│       └── database.ts           # TypeScript types for DB
├── middleware.ts                 # Route protection
├── tailwind.config.ts            # Custom colors, animations
├── .env.local                    # Supabase credentials
└── package.json
```

---

## ✅ What's Built

### Landing Page (`/`)
- Animated constellation background (mouse-interactive)
- Hero with staggered fade-in animations
- Interactive zodiac selector
- Expandable feature cards
- Scroll-triggered animations throughout
- Pricing section with monthly/annual toggle
- Editorial luxury design aesthetic

### Authentication
- Signup page with email/password
- Login page with "forgot password" link
- Google OAuth button (ready for configuration)
- Supabase integration with RLS policies
- Protected routes via middleware

### Onboarding (`/onboarding`)
- 4-step wizard: Name → Birth Date → Birth Time → Location
- "I don't know my birth time" checkbox
- City search with 200+ locations worldwide
- Saves to Supabase `birth_data` table

### Dashboard (`/dashboard`)
- Welcome header with user's name
- Quick stats: Sun, Moon, Rising signs with degrees
- Three tabs: Overview, Transits, Chart
- Birth data display with edit link
- Mock transit data (ready for real API)

### Natal Chart Visualization (`NatalChart.tsx`)
- Full SVG zodiac wheel with 12 signs
- Element coloring (fire/earth/air/water)
- Planet positions with symbols (☉☽☿♀♂♃♄⛢♆♇☊⚷)
- Aspect lines (conjunction, sextile, square, trine, opposition)
- Retrograde indicators
- **Tropical ↔ Draconic toggle**
- Interactive hover states
- Planet position list below chart

---

## 🔜 What's Pending

- [ ] **Astrology API integration** — Currently using mock planetary data
  - Options: AstrologyAPI (~$15/mo), Prokerala (free tier), self-calculate with Swiss Ephemeris
- [ ] **Synastry feature** — Compare two charts for relationship analysis
- [ ] **Real transit calculations** — Daily personalized aspects
- [ ] **AI interpretations** — RAG-based explanations for placements
- [ ] **Mobile responsiveness** — Fine-tuning for smaller screens
- [ ] **PDF report generation** — Export chart as downloadable report

---

## 🎨 Design System

### Colors (from `tailwind.config.ts`)
```
void-900: #0a0a0a (background)
ivory-100: #FFFFFF
ivory-300: #F5F5F5 (primary text)
ivory-500: #D4D4D4 (secondary text)
accent-gold: #C9A55C (highlights, CTAs)
accent-violet: #8B7BB5 (secondary accent)
```

### Typography
- **Display**: Cormorant Garamond (elegant serif for headings)
- **Body**: Inter (clean sans-serif)
- **Style**: Uppercase tracking for labels, italic for emphasis

### Animation Patterns
- Scroll-triggered fade-in (`animate-fade-in-up`)
- Hover interactions with scale and glow
- Subtle constellation movement in background

---

## 🗄 Database Schema (Supabase)

### `profiles` table
```sql
- id: UUID (references auth.users)
- email: TEXT
- full_name: TEXT
- created_at, updated_at: TIMESTAMP
```

### `birth_data` table
```sql
- id: UUID
- user_id: UUID (references auth.users)
- name: TEXT
- birth_date: DATE
- birth_time: TIME (nullable)
- birth_time_unknown: BOOLEAN
- city, country: TEXT
- latitude, longitude: DECIMAL
- timezone: TEXT
- is_primary: BOOLEAN
```

Row Level Security (RLS) is enabled — users can only access their own data.

---

## 🔐 Environment Variables

```env
NEXT_PUBLIC_SUPABASE_URL=https://widqlhnqyzngmatdltox.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJ... (JWT token)
```

---

## 🚀 Running the Project

```bash
cd c:\Users\memom\.gemini\antigravity\scratch\astral
npm install
npm run dev
# Opens at http://localhost:3000
```

---

## 📝 Key Decisions Made

1. **Editorial Luxury design** over playful/magical — targeting serious astrology enthusiasts
2. **Mock data first** — Build beautiful UI, integrate real API when budget allows
3. **Draconic charts** as differentiator — most apps don't offer this
4. **Supabase over Firebase** — Better PostgreSQL support, easier RLS
5. **SVG for charts** — Scalable, interactive, styleable (vs Canvas)
6. **200+ hardcoded cities** — Faster than geocoding API, can upgrade later

---

## 🤝 Collaboration Notes

- **Sister** is the astrology domain expert — consult for feature validation
- **Beta testers** — Sister's friends, Reddit r/astrology, Discord communities
- **Monetization** — Freemium model with Pro tier ($14/mo) planned

---

*Last updated: December 2024*

