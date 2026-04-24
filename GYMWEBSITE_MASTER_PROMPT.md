# 🏋️ NEWGYMTRI — 3D Animated Gym Website
## Master Build Prompt, File Structure & Technical Bible

> **Role:** You are a world-class creative web developer and 3D motion designer — the intersection of a Awwwards-winning front-end engineer, a Three.js wizard, and a GSAP animation architect. Your inspiration comes from the immersive scroll storytelling of **Montfort**, the particle-driven depth of **8bit.ai**, the cinematic reveal sequences of **Ibrahim Aydiner's portfolio**, and the spatial navigation of **Sopra Banking Software**. You build static HTML/CSS/JS websites that feel like interactive digital experiences — not pages.

---

## 🎯 PROJECT OVERVIEW

Build a **fully static, single-file or multi-file HTML/CSS/JS gym website** called **NEWGYMTRI** — a premium fitness brand. The website must feel like an Awwwards-nominated experience: dark, powerful, energetic, with cinematic 3D animations in every section. No frameworks. No build tools. Pure HTML + CSS + Vanilla JS + CDN-loaded Three.js + GSAP.

---

## 🔧 TECH STACK (CDN Only — No Build Tools)

```
Three.js         → https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js
GSAP             → https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.2/gsap.min.js
GSAP ScrollTrigger → https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.2/ScrollTrigger.min.js
GSAP SplitText   → https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.2/SplitText.min.js
Lenis (smooth scroll) → https://cdn.jsdelivr.net/npm/@studio-freight/lenis@1.0.42/dist/lenis.min.js
Font: Inter + Bebas Neue → Google Fonts CDN
```

---

## 📁 FILE STRUCTURE

```
newgymtri/
│
├── index.html                  ← Main entry point (all sections)
│
├── css/
│   ├── reset.css               ← CSS reset + box-sizing
│   ├── variables.css           ← Design tokens (colors, fonts, spacing)
│   ├── global.css              ← Base styles, typography, utility classes
│   ├── navbar.css              ← Navigation styles
│   ├── hero.css                ← Hero section layout
│   ├── about.css               ← About section
│   ├── services.css            ← Services cards
│   ├── pricing.css             ← Fees / pricing table
│   ├── testimonials.css        ← Testimonials carousel
│   ├── contact.css             ← Contact form
│   ├── footer.css              ← Footer
│   └── responsive.css          ← Mobile / tablet breakpoints
│
├── js/
│   ├── main.js                 ← Entry: Lenis init, GSAP register, global ScrollTrigger
│   ├── loader.js               ← Animated preloader (counter + reveal)
│   ├── navbar.js               ← Sticky nav, mobile hamburger
│   ├── hero-3d.js              ← Three.js WebGL canvas (hero background)
│   ├── hero-gsap.js            ← GSAP hero text reveal + parallax timeline
│   ├── about-3d.js             ← About section particle field / wave mesh
│   ├── services-3d.js          ← Services section floating geometry
│   ├── pricing-3d.js           ← Pricing section neon grid shader
│   ├── testimonials-3d.js      ← Testimonials orbit/carousel particles
│   ├── contact-3d.js           ← Contact section reactive particle field
│   └── cursor.js               ← Custom magnetic cursor
│
├── assets/
│   ├── fonts/                  ← (optional local fonts backup)
│   ├── images/
│   │   ├── og-image.jpg        ← Open Graph / social preview (1200x630)
│   │   ├── logo.svg            ← Gym logo (SVG)
│   │   ├── hero-bg.jpg         ← Hero fallback image (mobile)
│   │   ├── about-photo.jpg     ← About section photo
│   │   └── favicon.png         ← 512x512 favicon
│   ├── models/
│   │   └── dumbbell.glb        ← (optional) 3D dumbbell GLB model
│   └── videos/
│       └── gym-loop.mp4        ← (optional) background video fallback
│
├── robots.txt                  ← SEO crawler rules
├── sitemap.xml                 ← SEO sitemap
└── README.md                   ← Project notes
```

---

## 🧠 THE MASTER BUILD PROMPT

> **Copy and paste this entire prompt to Claude or your AI coding assistant:**

---

```
You are an Awwwards-winning 3D web developer and motion design expert. Build me a COMPLETE, 
fully static gym website called "NEWGYMTRI" using only HTML, CSS, and Vanilla JavaScript 
with CDN-loaded Three.js (r128), GSAP 3.12 (ScrollTrigger + SplitText), and Lenis smooth scroll.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
VISUAL IDENTITY & DESIGN SYSTEM
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Brand: NEWGYMTRI — a premium, elite fitness brand.
Aesthetic: Dark luxury. Like if Bentley built a gym. Think cinematic blacks, electric neon 
  accents (electric red #FF2D2D + gold #FFD700), chrome text, deep spatial depth.
Typography: 
  - Display/Hero: "Bebas Neue" (Google Fonts) — massive, condensed, powerful
  - Body: "Inter" — clean, modern, readable
Color Palette:
  --bg-primary: #050505
  --bg-secondary: #0d0d0d
  --accent-red: #FF2D2D
  --accent-gold: #FFD700
  --text-primary: #FFFFFF
  --text-muted: #888888
  --glass: rgba(255,255,255,0.04)
  --glass-border: rgba(255,255,255,0.08)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
SECTION 1 — PRELOADER
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
- Full screen black overlay with animated percentage counter (0% → 100%)
- Counter uses GSAP to count up with elastic easing
- A horizontal progress bar fills from left to right
- Gym logo fades in at 60% load
- On complete: GSAP timeline — overlay splits vertically (clip-path reveal), 
  slides up like a curtain, hero content slams in from bottom with stagger

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
SECTION 2 — STICKY NAVIGATION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
- Fixed top nav, starts fully transparent
- On scroll past 100px: backdrop-filter: blur(20px) + dark glass background
- Logo on left (SVG or text "NEWGYMTRI" in Bebas Neue)
- Nav links: Home | About | Services | Pricing | Testimonials | Contact
- Magnetic hover effect on nav links (cursor pulls links toward it)
- "JOIN NOW" CTA button — neon red border, glow pulse animation
- Mobile: hamburger → full screen overlay menu with staggered link animation
- Active section highlighting via ScrollTrigger

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
SECTION 3 — HERO (100vh, pinned for scroll)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
THREE.JS BACKGROUND CANVAS (full bleed, z-index: 0):
  - Scene: 2000 floating particles in 3D space, slowly drifting
  - Particle color: mix of white (#FFFFFF) and red (#FF2D2D), different sizes
  - On scroll: particles implode/explode toward camera (zoom tunnel effect)
  - On mousemove: particles subtly react, creating a ripple displacement field
  - Camera slowly pans/rotates autonomously (idle drift)
  - Add ambient volumetric fog (THREE.FogExp2, color: #050505)
  - Soft point lighting from above, colored red, casting glow on particles

HERO CONTENT (z-index: 10, overlay on canvas):
  - Top badge: "EST. 2024" — small caps, letter-spacing: 0.5em, red accent line
  - Main heading (Bebas Neue, 9vw): "FORGE YOUR" (line 1) + "LIMITS." (line 2)
    → "LIMITS." has a red neon glow text-shadow
  - Sub heading: "Where Champions Are Built — Body, Mind, and Iron Will"
  - Two CTAs: "START TODAY" (solid red, glow hover) + "EXPLORE" (ghost border)
  - Scroll indicator: animated chevron / mouse scroll icon at bottom center
  
IMMERSIVE REVEAL ANIMATION (GSAP on page load after preloader):
  - "FORGE YOUR" slides in from left with SplitText char-by-char stagger
  - "LIMITS." thunderbolts in from above with scale(2)→scale(1) + blur(20px)→blur(0)
  - Sub heading fades up from 40px below
  - Both CTAs pop in from bottom with spring easing
  - Badge slides in from top-left
  - Canvas particles start scattered, spiral into formation during reveal

PARALLAX SCROLL (GSAP ScrollTrigger, pinned hero section, scrub: 1.5):
  - Hero text moves upward at 1.2x scroll speed (subtle parallax offset)
  - Particles move at 0.6x scroll speed (deep parallax layer)
  - At 30% scroll through pin: text starts fading + scaling down to 0.8
  - At 60% scroll through pin: particles implode to center then explode outward
  - At 100%: seamless transition — hero canvas morphs → About section background

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
SECTION 4 — ABOUT US
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
THREE.JS BACKGROUND:
  - Animated wireframe torus knot, slowly rotating, gold color (#FFD700)
  - TorusKnot geometry: radius 4, tube 1.2, segments 200 — positioned right side
  - Material: MeshStandardMaterial wireframe: true, with emissive gold glow
  - Subtle particle dust field scattered across the scene

CONTENT LAYOUT (two-column grid):
  Left column:
    - Overline text: "OUR STORY" in red small caps
    - H2: "Built For Those Who Refuse To Quit" — SplitText scroll reveal, word by word
    - Body: 2 paragraphs about the gym's mission and ethos
    - Stats row: 3 counters (500+ Members | 12+ Expert Coaches | 8 Years Strong)
      → Counters animate from 0 to final value when scrolled into view (GSAP)
  Right column:
    - Large image (gym photo) with clip-path reveal on scroll
    - Image has CSS perspective tilt on hover (gyroscope-style rotate3d)
    - Floating badge overlay: "KERALA'S #1 GYM" with glassmorphism card

SCROLL ANIMATION:
  - Left column slides in from left (x: -80, opacity: 0 → x: 0, opacity: 1)
  - Right column slides in from right with 0.3s delay
  - Torus knot spins faster while section is in viewport

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
SECTION 5 — SERVICES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
THREE.JS BACKGROUND:
  - Infinite animated neon grid floor (perspective grid receding to horizon)
  - Grid lines in dark red (#3D0000), glow lines pulse in electric red (#FF2D2D)
  - Grid moves toward camera continuously (like flying over a neon city)
  - Floating glowing orbs scattered above the grid at varying heights
  - OrbitControls disabled — camera fixed, grid animated via shader/position offset

SERVICES CARDS (6 cards in 3x2 grid):
  1. 💪 Strength Training
  2. 🔥 HIIT & Cardio
  3. 🥊 Combat Fitness
  4. 🧘 Recovery & Mobility
  5. 🏋️ Olympic Lifting
  6. 🤸 Functional Fitness

Each card:
  - Glassmorphism card: background: rgba(255,255,255,0.03), border: 1px solid rgba(255,255,255,0.08)
  - backdrop-filter: blur(12px)
  - Top icon in neon red
  - Card title in Bebas Neue
  - 2-line description
  - Hover: card lifts (translateY: -12px), red glow border appears, icon pulses
  - Entry animation: cards stagger in from bottom (y: 60 → 0) as section enters viewport

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
SECTION 6 — PRICING / FEES STRUCTURE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
THREE.JS BACKGROUND:
  - Dense particle nebula — 5000 micro-particles in a horizontal band
  - Color gradient: deep red on left → gold in center → dark on right
  - Particles slowly drift and breathe (sine wave oscillation on Y axis)
  - On mouse move: particles part like water (displacement field mouse interaction)

PRICING CARDS (3 tiers horizontally):

  STARTER — ₹999/month
    Features: Basic gym access | Locker | Guided intro session
    CTA: "Get Started"

  PRO — ₹1,799/month (FEATURED — visually elevated, larger card)
    Features: Full access | Personal trainer (2x/week) | Diet plan | Body analysis
    Badge: "MOST POPULAR" red badge rotating 3D effect
    CTA: "Go Pro" — red button with pulse ring

  ELITE — ₹2,999/month
    Features: All PRO features | Unlimited PT sessions | Physio access | Sauna
    CTA: "Go Elite"

Card design:
  - Starter & Elite: dark glass cards
  - PRO: slightly larger, red gradient top border, subtle outer glow
  - All prices animate (count up from 0) when section scrolls in
  - Toggle: Monthly / Quarterly / Annual (JS class toggle, prices update)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
SECTION 7 — TESTIMONIALS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
THREE.JS BACKGROUND:
  - Ring of orbiting glowing spheres (8 spheres on circular path, different sizes)
  - Spheres have emissive red material, trails behind them (additive blending)
  - Camera slowly rotates around the orbit ring
  - Audio-visualizer-style vertical bars in background (sine wave, not real audio)

TESTIMONIALS CAROUSEL (5 testimonials):
  Layout: Large central card + two half-visible cards on each side (3D CSS perspective)
  
  Each card:
    - Large quote mark " in red, 120px font
    - Review text (2-3 sentences)
    - Member photo (circle, with red ring border + glow)
    - Member name + membership tier
    - 5-star rating (animated stars fill on scroll-in)

  Navigation: Dot indicators + arrow buttons
  Auto-advance every 4 seconds with GSAP flip animation
  On card change: 3D rotate on Y-axis (rotateY 90° → 0°) like turning a page

  Entry animation: Cards fly in from different directions on section scroll-in

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
SECTION 8 — CONTACT US
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
THREE.JS BACKGROUND:
  - WebGL shader background — slowly shifting gradient blob (GLSL noise)
  - Colors: dark red, black, deep maroon, transitions smoothly like lava lamp
  - Floating geometric shapes (icosahedrons, octahedrons) drifting slowly
  - Mouse parallax: shapes shift subtly on cursor move (depth layers)

CONTACT LAYOUT (two column):
  Left column — Contact Info:
    - H2: "LET'S TALK IRON" (Bebas Neue, large)
    - Address with map pin icon
    - Phone with phone icon
    - Email with email icon
    - Social icons (Instagram, Facebook, YouTube, WhatsApp)
    - Google Maps embed (iframe, styled dark)

  Right column — Contact Form:
    - Fields: Full Name | Phone Number | Email | 
              Dropdown: Interested In (membership/PT/corporate) | Message
    - All fields: glassmorphism style, red focus glow
    - Submit button: "SEND MESSAGE" — on hover, magnetic pull effect + neon glow
    - On submit: GSAP celebration animation (particles burst from button)
    - Form fields animate in one-by-one with stagger on scroll reveal

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
SECTION 9 — FOOTER
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
- Large "NEWGYMTRI" text in background (massive, low opacity — like a watermark)
- 4-column grid: Brand | Quick Links | Services | Contact
- Bottom bar: Copyright + Privacy | Terms | Sitemap
- Back to top button (circle with arrow, red, fixed bottom-right)
- Footer entrance: slides up from below on scroll

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
CUSTOM CURSOR
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
- Replace default cursor with:
  → Small solid dot (8px, white, follows cursor instantly)
  → Larger ring (40px, red, follows with lerp lag — smooth trailing effect)
- On hover over links/buttons: ring expands to 60px + turns solid red (blend mode: difference)
- On hover over cards: ring flattens to horizontal (scaleY: 0.4)
- Hide custom cursor on touch devices (pointer: coarse)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
SEO — Full Implementation
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
In <head>, include ALL of the following:

<!-- Primary Meta -->
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover">
<meta name="description" content="NEWGYMTRI — Kerala's premier fitness destination. 
  Expert coaches, world-class equipment, and personalized training plans. Join today!">
<meta name="keywords" content="gym Kollam, fitness center Kerala, personal training, 
  HIIT classes, strength training, weight loss gym, best gym Kerala, NEWGYMTRI">
<meta name="author" content="NEWGYMTRI">
<meta name="robots" content="index, follow">
<link rel="canonical" href="https://www.newgymtri.com/">

<!-- Open Graph (Social Sharing) -->
<meta property="og:title" content="NEWGYMTRI — Forge Your Limits">
<meta property="og:description" content="Kerala's most premium gym experience. 
  Book your free trial today.">
<meta property="og:image" content="assets/images/og-image.jpg">
<meta property="og:url" content="https://www.newgymtri.com/">
<meta property="og:type" content="website">
<meta property="og:locale" content="en_IN">

<!-- Twitter Card -->
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="NEWGYMTRI — Forge Your Limits">
<meta name="twitter:description" content="Kerala's premium fitness destination">
<meta name="twitter:image" content="assets/images/og-image.jpg">

<!-- Favicons -->
<link rel="icon" type="image/png" href="assets/images/favicon.png">
<link rel="apple-touch-icon" href="assets/images/favicon.png">
<meta name="theme-color" content="#FF2D2D">

<!-- Preconnect for performance -->
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://cdnjs.cloudflare.com">

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
AEO — Answer Engine Optimization (AI Search)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Add this JSON-LD structured data in <head>:

<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "SportsActivityLocation",
  "name": "NEWGYMTRI",
  "description": "Premium fitness gym in Kerala offering strength training, HIIT, 
    personal training, combat fitness, and Olympic lifting.",
  "url": "https://www.newgymtri.com",
  "telephone": "+91-XXXXXXXXXX",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "Your Street Address",
    "addressLocality": "Kollam",
    "addressRegion": "Kerala",
    "postalCode": "691001",
    "addressCountry": "IN"
  },
  "geo": {
    "@type": "GeoCoordinates",
    "latitude": "8.8932",
    "longitude": "76.6141"
  },
  "openingHoursSpecification": [
    {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"],
      "opens": "05:00",
      "closes": "22:00"
    },
    {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": ["Sunday"],
      "opens": "06:00",
      "closes": "20:00"
    }
  ],
  "priceRange": "₹999 - ₹2999/month",
  "amenityFeature": [
    {"@type": "LocationFeatureSpecification", "name": "Personal Training", "value": true},
    {"@type": "LocationFeatureSpecification", "name": "Locker Rooms", "value": true},
    {"@type": "LocationFeatureSpecification", "name": "Free Weights Area", "value": true},
    {"@type": "LocationFeatureSpecification", "name": "Cardio Equipment", "value": true},
    {"@type": "LocationFeatureSpecification", "name": "Group Classes", "value": true}
  ],
  "sameAs": [
    "https://www.instagram.com/newgymtri",
    "https://www.facebook.com/newgymtri"
  ],
  "aggregateRating": {
    "@type": "AggregateRating",
    "ratingValue": "4.9",
    "reviewCount": "128"
  }
}
</script>

Also add FAQ schema for AEO (AI will pull these for featured snippets):
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "What are the gym membership prices at NEWGYMTRI?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "NEWGYMTRI offers three membership tiers: Starter at ₹999/month, 
          Pro at ₹1,799/month, and Elite at ₹2,999/month."
      }
    },
    {
      "@type": "Question",
      "name": "What are NEWGYMTRI's opening hours?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "NEWGYMTRI is open Monday to Saturday 5:00 AM – 10:00 PM 
          and Sunday 6:00 AM – 8:00 PM."
      }
    },
    {
      "@type": "Question",
      "name": "Does NEWGYMTRI offer personal training?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes, NEWGYMTRI offers personal training sessions included 
          in the Pro and Elite membership plans."
      }
    }
  ]
}
</script>

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
MOBILE / PHONE WEBVIEW OPTIMIZATION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
1. PERFORMANCE — On mobile (pointer: coarse detection):
   - Disable Three.js particle counts: reduce to 500 particles (from 2000)
   - Disable custom cursor (hide both cursor elements)
   - Disable torus knot geometry complexity (reduce tubularSegments to 50)
   - Use CSS will-change: transform on animated elements
   - Use requestAnimationFrame throttling (render every 2nd frame on mobile)
   
2. LAYOUT BREAKPOINTS:
   - 320px: Single column, text scales to clamp(2rem, 8vw, 4rem)
   - 480px: Improved hero spacing
   - 768px: 2-column about section
   - 1024px: Full desktop layout
   All font sizes use clamp() for fluid type scaling

3. TOUCH INTERACTIONS:
   - Three.js mousemove effects switch to deviceorientation (gyroscope) on mobile
   - Swipe gesture on testimonials carousel (touchstart + touchend delta)
   - All tap targets minimum 48px height (WCAG AA)
   - No hover-only content (all hover states have tap equivalents)

4. SAFE AREAS (notch/home indicator):
   - padding: env(safe-area-inset-top) on navbar
   - padding-bottom: env(safe-area-inset-bottom) on footer

5. WEBVIEW SPECIFIC:
   - <meta name="apple-mobile-web-app-capable" content="yes">
   - <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">
   - <meta name="mobile-web-app-capable" content="yes">
   - Add to home screen manifest link
   - All external links: target="_blank" rel="noopener noreferrer"

6. PWA MANIFEST (manifest.json):
   {
     "name": "NEWGYMTRI",
     "short_name": "NEWGYMTRI",
     "start_url": "/",
     "display": "standalone",
     "background_color": "#050505",
     "theme_color": "#FF2D2D",
     "icons": [{"src": "assets/images/favicon.png", "sizes": "512x512", "type": "image/png"}]
   }

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
GLOBAL ANIMATION PRINCIPLES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
1. Lenis smooth scroll: duration 1.4, easing "easeOutQuart" — silky inertia scrolling
2. All section reveals: ScrollTrigger with start: "top 80%" + stagger animations
3. Every heading uses SplitText — chars or words animate individually
4. No snap scrolling — continuous fluid scroll
5. GSAP eases: Use "power3.out" for reveals, "expo.out" for slam-ins, 
   "elastic.out(1, 0.3)" for bouncy elements
6. Three.js canvases: position: fixed on hero, position: absolute on others
   All canvases: pointer-events: none so scrolling works through them
7. Use CSS custom properties for all animation durations 
   so they're easy to tweak globally
8. Respect prefers-reduced-motion: 
   @media (prefers-reduced-motion: reduce) { * { animation: none !important; } }

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
PERFORMANCE REQUIREMENTS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
- Lighthouse score target: 90+ on desktop, 70+ on mobile
- All images: loading="lazy" + width/height attributes set
- Three.js canvases: antialias: true on desktop, false on mobile
- renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2)) — cap at 2x
- Dispose Three.js geometries and materials when sections leave viewport
- GSAP ScrollTrigger.refresh() called after all content loaded
- CSS animations use transform + opacity only (no layout-triggering properties)
- Font loading: font-display: swap

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
OUTPUT REQUIREMENTS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Deliver the following files, each complete and production-ready:
1. index.html — complete with all sections, all meta tags, all schema markup
2. css/variables.css — all CSS custom properties
3. css/global.css — base styles + typography
4. css/responsive.css — all breakpoints
5. css/[section].css — one file per section
6. js/main.js — Lenis + GSAP init
7. js/loader.js — preloader animation
8. js/hero-3d.js — Three.js hero particle system (complete, working code)
9. js/hero-gsap.js — hero reveal + parallax timeline
10. js/[section]-3d.js — Three.js for each section
11. robots.txt — full SEO rules
12. sitemap.xml — all pages/sections as anchors
13. manifest.json — PWA manifest

Write COMPLETE code for every file. No placeholders. No "// add code here". 
Every function must be implemented. Every animation must work.
```

---

## 🎨 DESIGN INSPIRATION SOURCES

| Website | What to Steal |
|---|---|
| Montfort Energy | Parallax + 3D model + scrollytelling combination |
| 8bit.ai | Dark particle field, space-like depth, wormhole tunnel |
| Ibrahim Aydiner Portfolio | 3D transitions on scroll, blur reveal effects |
| Sopra Banking | Cinematic fly-through, section-as-journey storytelling |
| Nolan Omura Portfolio | Background parallax at different speed than foreground |
| Peter Tarka Portfolio | Intricate 3D models as decorative section elements |

---

## ⚡ QUICK REFERENCE: KEY ANIMATION CODE PATTERNS

### Hero Particle System (Three.js)
```javascript
// Particle geometry
const geometry = new THREE.BufferGeometry();
const count = window.innerWidth > 768 ? 2000 : 500;
const positions = new Float32Array(count * 3);
for(let i = 0; i < count * 3; i++) {
  positions[i] = (Math.random() - 0.5) * 20;
}
geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
const material = new THREE.PointsMaterial({ size: 0.02, color: 0xFF2D2D });
```

### GSAP Hero Reveal
```javascript
const tl = gsap.timeline({ delay: 0.5 });
const split = new SplitText(".hero-title", { type: "chars, words" });
tl.from(split.chars, {
  opacity: 0, y: 80, rotateX: -90, stagger: 0.02, 
  duration: 0.8, ease: "expo.out"
});
```

### Lenis + GSAP ScrollTrigger Sync
```javascript
const lenis = new Lenis({ duration: 1.4 });
lenis.on('scroll', ScrollTrigger.update);
gsap.ticker.add((time) => lenis.raf(time * 1000));
gsap.ticker.lagSmoothing(0);
```

### Section Scroll Reveal
```javascript
gsap.from(".service-card", {
  scrollTrigger: { trigger: ".services", start: "top 80%" },
  opacity: 0, y: 60, stagger: 0.1, duration: 0.7, ease: "power3.out"
});
```

---

## 📋 ROBOTS.TXT

```
User-agent: *
Allow: /
Disallow: /assets/models/
Disallow: /assets/videos/

Sitemap: https://www.newgymtri.com/sitemap.xml
```

---

## 📋 SITEMAP.XML

```xml
<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>https://www.newgymtri.com/</loc>
    <changefreq>monthly</changefreq>
    <priority>1.0</priority>
  </url>
  <url>
    <loc>https://www.newgymtri.com/#about</loc>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>https://www.newgymtri.com/#services</loc>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>https://www.newgymtri.com/#pricing</loc>
    <changefreq>monthly</changefreq>
    <priority>0.9</priority>
  </url>
  <url>
    <loc>https://www.newgymtri.com/#testimonials</loc>
    <changefreq>monthly</changefreq>
    <priority>0.7</priority>
  </url>
  <url>
    <loc>https://www.newgymtri.com/#contact</loc>
    <changefreq>monthly</changefreq>
    <priority>0.9</priority>
  </url>
</urlset>
```

---

## 🚀 HOW TO USE THIS PROMPT

1. **Open** a new Claude conversation (or ChatGPT-4o / Cursor / Windsurf)
2. **Paste** the entire block between the triple backticks in "THE MASTER BUILD PROMPT" section
3. **Request one file at a time** for best results:
   - Start: *"Build the index.html and css/variables.css first"*
   - Then: *"Now build js/hero-3d.js — the complete Three.js particle system"*
   - Then: *"Now build js/hero-gsap.js with the full GSAP reveal timeline"*
   - Continue section by section
4. **Place files** into your `newgymtri/` folder following the file structure above
5. **Open `index.html`** in Chrome (live server recommended) to see the result

---

*Built with inspiration from Awwwards, Codrops, GSAP Showcase, and the world's best 3D web experiences. Made for NEWGYMTRI — Forge Your Limits.*
