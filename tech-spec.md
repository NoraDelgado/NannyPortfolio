# Technical Specification

## Nora Delgado Professional Nanny Website

**Version**: 1.0.0  
**Last Updated**: January 2026  
**Author**: Development Team

---

## 1. Executive Summary

This document outlines the technical architecture for a high-performance, single-page landing website designed to showcase professional nanny services. The site prioritizes speed, accessibility, and conversion optimization while maintaining zero JavaScript overhead for maximum performance.

---

## 2. Technology Stack

### 2.1 Frontend Framework: Astro 5.x

**Rationale**: Astro was selected based on comprehensive performance benchmarks:

| Metric | Astro | Next.js | Improvement |
|--------|-------|---------|-------------|
| Total Page Size | 91 KB | 257 KB | **65% smaller** |
| JavaScript Payload | 1.75 KB | 168 KB | **99% less JS** |
| Lighthouse Performance | 100/100 | 90-99/100 | **Consistent perfect scores** |
| Core Web Vitals Pass Rate | 50%+ | 25% | **2x higher** |
| Total Blocking Time | 0 ms | Variable | **Zero blocking** |

**Key Features Used**:
- Static Site Generation (SSG) - pre-renders all HTML at build time
- Component Islands - only hydrate interactive elements (none needed for this project)
- Built-in image optimization with `<Image />` component
- Zero-config TypeScript support

### 2.2 Styling: Tailwind CSS 4.x

**Rationale**: Utility-first CSS framework optimized for production:

- **Automatic CSS Purging**: Only ships CSS that's actually used
- **Design Tokens**: Custom color palette and typography scales
- **Responsive Utilities**: Mobile-first breakpoint system
- **No CSS-in-JS Runtime**: Zero JavaScript for styling

**Configuration**:
```typescript
// tailwind.config.mjs
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        // Warm, trustworthy palette for childcare
        primary: {
          50: '#fef7f0',
          100: '#fdecd9',
          500: '#e8945a',
          600: '#d4783f',
          700: '#b05e2e',
        },
        sage: {
          50: '#f6f7f4',
          100: '#e8ebe3',
          500: '#6b7c5e',
          600: '#556349',
        },
        cream: '#fffbf5',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        serif: ['Playfair Display', 'Georgia', 'serif'],
      },
    },
  },
}
```

### 2.3 TypeScript Configuration

**Strictness Level**: Strict mode enabled for maximum type safety

```json
// tsconfig.json
{
  "extends": "astro/tsconfigs/strict",
  "compilerOptions": {
    "strictNullChecks": true,
    "noImplicitAny": true,
    "noUnusedLocals": true,
    "noUnusedParameters": true
  }
}
```

### 2.4 Deployment: Cloudflare Pages

**Rationale**: Best free-tier offering for static sites:

| Feature | Cloudflare Pages |
|---------|------------------|
| Monthly Bandwidth | **Unlimited** |
| Build Minutes | 500/month |
| Edge Locations | 300+ globally |
| Custom Domains | 100 per project |
| SSL/TLS | Automatic, free |
| Preview Deployments | Automatic per commit |

**Build Configuration**:
```yaml
# wrangler.toml (optional, can use dashboard)
name = "nora-nanny"
compatibility_date = "2026-01-01"

[site]
bucket = "./dist"
```

---

## 3. Architecture

### 3.1 Component Architecture

```
src/
├── components/
│   ├── ui/                    # Primitive UI components
│   │   ├── Button.astro
│   │   ├── Card.astro
│   │   ├── Badge.astro
│   │   └── Icon.astro
│   │
│   ├── sections/              # Page sections
│   │   ├── Hero.astro         # Hook section with headline + CTA
│   │   ├── SocializationModel.astro  # Addresses daughter value prop
│   │   ├── Expertise.astro    # Methodology and activities
│   │   ├── Testimonials.astro # Social proof carousel
│   │   ├── Certifications.astro  # Credentials list
│   │   └── Contact.astro      # CTA + contact info
│   │
│   └── common/
│       ├── Header.astro       # Minimal nav (scroll-to-section)
│       └── Footer.astro
│
├── layouts/
│   └── Layout.astro           # Base HTML wrapper
│
├── pages/
│   └── index.astro            # Single landing page
│
├── styles/
│   └── global.css             # Tailwind imports + custom utilities
│
├── types/
│   └── index.ts               # TypeScript interfaces
│
└── data/
    └── testimonials.ts        # Testimonial data array
```

### 3.2 Data Flow

Since this is a static landing page, all data is embedded at build time:

```typescript
// src/data/testimonials.ts
interface Testimonial {
  quote: string;
  author: string;
  relationship: string;
  childAge: string;
}

export const testimonials: Testimonial[] = [
  {
    quote: "It is impossible to put into words how much we have loved having Nora...",
    author: "Mounica and Evan",
    relationship: "parents",
    childAge: "3-year-old"
  },
  // ... more testimonials
];
```

### 3.3 Image Optimization Pipeline

**Strategy**: Use Astro's built-in `<Image />` component for automatic optimization:

```astro
---
import { Image } from 'astro:assets';
import heroImage from '../assets/images/hero.jpg';
---

<Image 
  src={heroImage}
  alt="Nora interacting with children at the park"
  widths={[400, 800, 1200]}
  sizes="(max-width: 768px) 100vw, 50vw"
  format="webp"
  quality={80}
  loading="lazy"
  decoding="async"
/>
```

**Optimizations Applied**:
- Automatic WebP/AVIF conversion
- Responsive `srcset` generation
- Lazy loading for below-fold images
- Eager loading for hero image (LCP optimization)
- Proper `width` and `height` attributes (CLS prevention)

---

## 4. Performance Requirements

### 4.1 Core Web Vitals Targets

| Metric | Target | Measurement |
|--------|--------|-------------|
| **LCP** (Largest Contentful Paint) | < 1.5s | Hero image load time |
| **FID** (First Input Delay) | < 50ms | Time to interactive |
| **CLS** (Cumulative Layout Shift) | < 0.05 | Layout stability |
| **TTFB** (Time to First Byte) | < 200ms | Server response |

### 4.2 Lighthouse Score Targets

| Category | Target |
|----------|--------|
| Performance | 100 |
| Accessibility | 100 |
| Best Practices | 100 |
| SEO | 100 |

### 4.3 Bundle Size Budget

| Asset Type | Maximum Size |
|------------|--------------|
| HTML | < 50 KB |
| CSS | < 20 KB |
| JavaScript | < 5 KB (only if absolutely needed) |
| Total Images (optimized) | < 500 KB |
| **Total Page Weight** | **< 600 KB** |

---

## 5. SEO Implementation

### 5.1 Meta Tags

```astro
---
// src/layouts/Layout.astro
interface Props {
  title: string;
  description: string;
}

const { title, description } = Astro.props;
const canonicalURL = new URL(Astro.url.pathname, Astro.site);
---

<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <meta name="description" content={description} />
  
  <!-- Open Graph -->
  <meta property="og:title" content={title} />
  <meta property="og:description" content={description} />
  <meta property="og:type" content="website" />
  <meta property="og:url" content={canonicalURL} />
  <meta property="og:image" content="/og-image.jpg" />
  
  <!-- Twitter Card -->
  <meta name="twitter:card" content="summary_large_image" />
  
  <!-- Canonical -->
  <link rel="canonical" href={canonicalURL} />
  
  <!-- Local Business Schema -->
  <script type="application/ld+json">
    {
      "@context": "https://schema.org",
      "@type": "LocalBusiness",
      "name": "Nora Delgado - Professional Nanny",
      "description": "Professional nanny services in North Fort Myers and Cape Coral, Florida",
      "telephone": "+1-813-618-9252",
      "address": {
        "@type": "PostalAddress",
        "addressLocality": "North Fort Myers",
        "addressRegion": "FL",
        "addressCountry": "US"
      }
    }
  </script>
</head>
```

### 5.2 Sitemap Generation

```javascript
// astro.config.mjs
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://nora-nanny.pages.dev',
  integrations: [sitemap()],
});
```

---

## 6. Accessibility Requirements

### 6.1 WCAG 2.1 AA Compliance

| Requirement | Implementation |
|-------------|----------------|
| Color Contrast | Minimum 4.5:1 for body text, 3:1 for large text |
| Focus Indicators | Visible focus rings on all interactive elements |
| Alt Text | Descriptive alt text on all images |
| Heading Hierarchy | Proper H1 → H2 → H3 structure |
| Link Text | Descriptive, not "click here" |
| Skip Navigation | Skip-to-content link for keyboard users |

### 6.2 Semantic HTML Structure

```html
<body>
  <a href="#main" class="skip-link">Skip to main content</a>
  
  <header role="banner">
    <nav role="navigation" aria-label="Main navigation">
      <!-- Navigation links -->
    </nav>
  </header>
  
  <main id="main" role="main">
    <section aria-labelledby="hero-heading">
      <h1 id="hero-heading">Professional Nanny & Early Childhood Development</h1>
    </section>
    
    <section aria-labelledby="approach-heading">
      <h2 id="approach-heading">The Peer Socialization Model</h2>
    </section>
    
    <!-- More sections... -->
  </main>
  
  <footer role="contentinfo">
    <!-- Footer content -->
  </footer>
</body>
```

---

## 7. Security Considerations

### 7.1 Headers (Cloudflare Pages)

```toml
# _headers file in public/
/*
  X-Frame-Options: DENY
  X-Content-Type-Options: nosniff
  Referrer-Policy: strict-origin-when-cross-origin
  Permissions-Policy: camera=(), microphone=(), geolocation=()
  Content-Security-Policy: default-src 'self'; img-src 'self' data:; style-src 'self' 'unsafe-inline'; font-src 'self' https://fonts.gstatic.com
```

### 7.2 Contact Form (If Added Later)

For future contact form implementation:
- Use Cloudflare Pages Functions or external service (Formspree, Netlify Forms)
- Implement rate limiting
- Add honeypot field for bot detection
- Validate all inputs server-side

---

## 8. Browser Support

### 8.1 Target Browsers

| Browser | Minimum Version |
|---------|-----------------|
| Chrome | 90+ |
| Firefox | 90+ |
| Safari | 14+ |
| Edge | 90+ |
| iOS Safari | 14+ |
| Android Chrome | 90+ |

### 8.2 CSS Feature Usage

All CSS features used are supported in target browsers:
- CSS Grid and Flexbox
- CSS Custom Properties (variables)
- CSS aspect-ratio
- CSS scroll-behavior: smooth

---

## 9. Monitoring & Analytics

### 9.1 Cloudflare Analytics (Recommended)

Privacy-focused analytics included free with Cloudflare Pages:
- No cookies required
- GDPR compliant
- Core Web Vitals tracking
- Geographic visitor data

### 9.2 Optional: Plausible or Fathom

For more detailed analytics while maintaining privacy:
```html
<!-- Plausible Analytics -->
<script defer data-domain="nora-nanny.pages.dev" src="https://plausible.io/js/script.js"></script>
```

---

## 10. Development Workflow

### 10.1 Local Development

```powershell
# Start development server with hot reload
pnpm dev

# Server runs at http://localhost:4321
# Changes reflect instantly
```

### 10.2 Production Build

```powershell
# Build static site
pnpm build

# Preview production build
pnpm preview

# Output in ./dist/ directory
```

### 10.3 Type Checking

```powershell
# Run Astro type checker
pnpm astro check

# Run TypeScript compiler
pnpm tsc --noEmit
```

---

## 11. Dependencies

### 11.1 Production Dependencies

```json
{
  "dependencies": {
    "astro": "^5.x"
  }
}
```

### 11.2 Development Dependencies

```json
{
  "devDependencies": {
    "@astrojs/check": "^0.9.x",
    "@astrojs/sitemap": "^3.x",
    "@astrojs/tailwind": "^6.x",
    "tailwindcss": "^4.x",
    "typescript": "^5.x",
    "prettier": "^3.x",
    "prettier-plugin-astro": "^0.14.x"
  }
}
```

---

## 12. Future Enhancements

### Phase 2 (Optional)

1. **Contact Form**: Cloudflare Pages Functions for form handling
2. **Scheduling Integration**: Calendly embed for booking consultations
3. **Blog Section**: Parenting tips to improve SEO
4. **Multi-language**: Spanish translation for broader reach

### Phase 3 (Optional)

1. **Client Portal**: Private area for current families with daily logs
2. **Gallery**: Photo gallery with family permission
3. **Reviews Integration**: Pull reviews from Google/Care.com
