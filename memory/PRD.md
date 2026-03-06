# Manna Landing Page - PRD

## Original Problem Statement
Build a production-ready static landing page for Manna (mannagive.org) - a decentralized giving app enabling donors to fund recipients directly via NFC debit cards. The page lives under `/landing` in the existing GitHub repo, using plain HTML/CSS/vanilla JS with Netlify Forms.

## Architecture
- **Stack**: Static HTML, CSS, vanilla JavaScript (no frameworks, no build step)
- **Hosting**: Netlify (configured via `netlify.toml`)
- **Forms**: Netlify Forms with shared form, honeypot spam protection, hidden `interest_type` field
- **Fonts**: Syne (headings), Outfit (body) via Google Fonts CDN
- **Icons**: Font Awesome 6.5.1 CDN

## User Personas
1. **Donors** - Want to understand and join the giving platform
2. **Investors** - Evaluating Manna for investment opportunities
3. **Partners** - Organizations (shelters, nonprofits) wanting to integrate
4. **Early adopters** - Tech-savvy users wanting early access

## Core Requirements (Static)
- Light theme with navy (#1C3F7A) + gold (#F5A623) + blue (#0A66C2) palette
- 10 content sections: Header, Hero, Problem, How It Works, Values, Features, Screenshots, FAQ, Join/Conversion, Footer
- Shared Netlify form with 4 interest types: waitlist, early_access, investor, partner
- Responsive design (desktop, tablet, mobile)
- Scroll reveal animations
- FAQ accordion
- CSS phone mockup frames for app screenshots
- Abstract narrative SVG background graphics

## What's Been Implemented (Jan 2026)
- [x] Complete landing page with all 10 sections
- [x] Responsive layout (mobile, tablet, desktop)
- [x] Sticky header with blur backdrop
- [x] Hero section with phone mockups and CTAs
- [x] Problem section with stat cards
- [x] How It Works with 4-step flow
- [x] Values cards (Direct, Dignified, Transparent, Immediate)
- [x] 3 alternating feature sections with phone mockups
- [x] Horizontal scrollable screenshots gallery (8 screenshots)
- [x] FAQ accordion (6 questions)
- [x] Join section with 4 interest type tabs + form switching
- [x] Form with conditional fields (org/message show for investor/partner)
- [x] Honeypot anti-spam field
- [x] Thank-you page for form submission redirect
- [x] netlify.toml with publish config + security headers
- [x] Logo processing (transparent backgrounds for navy + white variants)
- [x] Screenshot optimization (15 app screenshots resized to web-friendly JPGs)
- [x] Narrative SVG background graphics in hero, how-it-works, features, join sections
- [x] Scroll reveal animations (IntersectionObserver)
- [x] Smooth scroll navigation
- [x] Mobile hamburger menu
- [x] SEO metadata (title, description, Open Graph, Twitter cards)
- [x] All 25 test cases passed (100%)

## File Structure
```
/app/landing/
├── index.html              # Main landing page
├── styles.css              # All styles
├── app.js                  # Minimal JS
├── thank-you.html          # Form success page
└── assets/
    ├── logo-navy.png           # Original navy logo
    ├── logo-white.png          # Original white logo
    ├── logo-navy-transparent.png   # Processed for light bg
    ├── logo-white-transparent.png  # Processed for dark bg
    └── screenshots/            # 15 optimized app screenshots (JPG, 400px wide)
/app/netlify.toml               # Netlify config
```

## Prioritized Backlog
### P0 (Critical)
- None remaining

### P1 (Important)
- Add favicon (Manna icon)
- Add actual Open Graph image for social sharing
- Performance audit (Lighthouse)
- Accessibility audit (WCAG 2.1)

### P2 (Nice to have)
- Add cookie consent banner
- Add Google Analytics / Plausible analytics
- Add more app screenshots as they become available
- Consider adding a testimonials/social proof section
- Video demo embed in features section

## Next Tasks
1. Deploy to Netlify and configure mannagive.org domain
2. Test Netlify Forms submission in production
3. Add analytics tracking
4. Create favicon and OG image assets
