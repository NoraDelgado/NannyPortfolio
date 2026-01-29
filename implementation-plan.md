# Implementation Plan

## Nora Delgado Professional Nanny Website

**Step-by-Step Build Guide**

---

## Overview

This document provides a detailed, sequential implementation plan for building and deploying a professional single-page nanny portfolio website. Follow each phase in order.

**Estimated Build Time**: 2-4 hours (excluding content refinement)

---

## Phase 1: Project Initialization

### Step 1.1: Create Astro Project

```powershell
# Navigate to project directory
cd "c:\Users\norae\Downloads\nanny project"

# Create new Astro project
pnpm create astro@latest . --template minimal --typescript strict --install --git

# Note: When prompted:
# - Template: minimal
# - TypeScript: strict
# - Install dependencies: yes
# - Initialize git: yes
```

### Step 1.2: Install Dependencies

```powershell
# Add Tailwind CSS integration
pnpm add @astrojs/tailwind tailwindcss

# Add sitemap plugin for SEO
pnpm add @astrojs/sitemap

# Add type checking
pnpm add -D @astrojs/check
```

### Step 1.3: Configure Astro

Create/update `astro.config.mjs`:

```javascript
import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://nora-nanny.pages.dev',
  integrations: [
    tailwind(),
    sitemap(),
  ],
  build: {
    inlineStylesheets: 'auto',
  },
  image: {
    service: {
      entrypoint: 'astro/assets/services/sharp',
    },
  },
});
```

### Step 1.4: Configure Tailwind

Create `tailwind.config.mjs`:

```javascript
/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#f6f7f4',
          100: '#e8ebe3',
          200: '#d4daca',
          300: '#b5c0a5',
          400: '#94a37e',
          500: '#6b7c5e',
          600: '#556349',
          700: '#434d3a',
          800: '#373f31',
          900: '#2f352a',
        },
        accent: {
          50: '#fef7f0',
          100: '#fdecd9',
          200: '#f9d5b2',
          300: '#f4b880',
          400: '#ee934d',
          500: '#e8945a',
          600: '#d4783f',
          700: '#b05e2e',
          800: '#8d4b2a',
          900: '#724025',
        },
        cream: '#fffbf5',
        charcoal: '#2d3436',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        serif: ['Playfair Display', 'Georgia', 'serif'],
      },
    },
  },
  plugins: [],
};
```

### Step 1.5: Configure TypeScript

Update `tsconfig.json`:

```json
{
  "extends": "astro/tsconfigs/strict",
  "compilerOptions": {
    "baseUrl": ".",
    "paths": {
      "@/*": ["src/*"],
      "@components/*": ["src/components/*"],
      "@layouts/*": ["src/layouts/*"],
      "@assets/*": ["src/assets/*"]
    },
    "strictNullChecks": true,
    "noImplicitAny": true
  }
}
```

---

## Phase 2: Project Structure Setup

### Step 2.1: Create Directory Structure

```powershell
# Create source directories
New-Item -ItemType Directory -Path "src/components/sections" -Force
New-Item -ItemType Directory -Path "src/components/ui" -Force
New-Item -ItemType Directory -Path "src/layouts" -Force
New-Item -ItemType Directory -Path "src/styles" -Force
New-Item -ItemType Directory -Path "src/assets/images" -Force
New-Item -ItemType Directory -Path "src/data" -Force
New-Item -ItemType Directory -Path "src/types" -Force
New-Item -ItemType Directory -Path "public" -Force
```

### Step 2.2: Copy Portfolio Images

```powershell
# Copy images from portfolio folder to assets
Copy-Item "nanny portfolio\*.jpg" "src\assets\images\" -Force
Copy-Item "nanny portfolio\*.jpeg" "src\assets\images\" -Force
```

### Step 2.3: Create Global Styles

Create `src/styles/global.css`:

```css
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Playfair+Display:wght@600;700&display=swap');

@tailwind base;
@tailwind components;
@tailwind utilities;

@layer base {
  html {
    scroll-behavior: smooth;
  }
  
  body {
    @apply bg-cream text-charcoal antialiased;
    font-family: 'Inter', system-ui, sans-serif;
  }
  
  h1, h2, h3, h4 {
    font-family: 'Playfair Display', Georgia, serif;
    @apply font-semibold;
  }
}

@layer components {
  .section-padding {
    @apply py-16 md:py-24;
  }
  
  .container-custom {
    @apply max-w-6xl mx-auto px-6 md:px-8;
  }
}

@layer utilities {
  .text-balance {
    text-wrap: balance;
  }
}

/* Respect reduced motion preferences */
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    transition-duration: 0.01ms !important;
  }
}
```

---

## Phase 3: Create Type Definitions

### Step 3.1: Define TypeScript Interfaces

Create `src/types/index.ts`:

```typescript
export interface Testimonial {
  quote: string;
  author: string;
  relationship: string;
  childAge: string;
}

export interface Service {
  icon: string;
  title: string;
  description: string;
}

export interface Certification {
  title: string;
  icon: string;
}

export interface ContactInfo {
  phone: string;
  phoneFormatted: string;
  location: string;
  name: string;
}
```

---

## Phase 4: Create Data Files

### Step 4.1: Create Testimonials Data

Create `src/data/testimonials.ts`:

```typescript
import type { Testimonial } from '@/types';

export const testimonials: Testimonial[] = [
  {
    quote: "It is impossible to put into words how much we have loved having Nora to be our son's nanny and a part of our family over the past few years. We will never forget the impact she had on him and his development. Nora is an extremely sweet, hard working, loyal and dedicated person.",
    author: "Mounica and Evan",
    relationship: "parents",
    childAge: "3-year-old"
  },
  {
    quote: "Nora is a great nanny. I'm very glad we could find her. She and her daughter had become amazing friends with my daughter.",
    author: "Kelly",
    relationship: "mother",
    childAge: "9-month-old"
  },
  {
    quote: "Nora was absolutely wonderful with our daughter. She's reliable, thoughtful, and genuinely loves what she does.",
    author: "Edgar",
    relationship: "father",
    childAge: "1-year-old"
  }
];
```

### Step 4.2: Create Site Data

Create `src/data/site.ts`:

```typescript
import type { ContactInfo, Service, Certification } from '@/types';

export const contactInfo: ContactInfo = {
  name: "Nora Delgado",
  phone: "8136189252",
  phoneFormatted: "(813) 618-9252",
  location: "North Fort Myers & Cape Coral, Florida"
};

export const services: Service[] = [
  {
    icon: "🧩",
    title: "STEM Precursors",
    description: "Focus on puzzles, LEGOs, and building blocks to develop spatial awareness and logic."
  },
  {
    icon: "📚",
    title: "No Screens",
    description: "We focus on books, sensory play, and music for healthy cognitive development."
  },
  {
    icon: "🌳",
    title: "Gross Motor Skills",
    description: "Daily outdoor walks and park visits to build strength and coordination."
  },
  {
    icon: "🥗",
    title: "Nutrition",
    description: "Passionate about cooking nutritious meals. I can prepare healthy solids and meals for your child."
  }
];

export const certifications: Certification[] = [
  { title: "CPR/First Aid Certified", icon: "🏥" },
  { title: "Non-Smoker", icon: "🚭" },
  { title: "Clean Driving Record", icon: "🚗" },
  { title: "Bachelor's Degree in Data Science", icon: "🎓" }
];
```

---

## Phase 5: Create Layout Component

### Step 5.1: Base Layout

Create `src/layouts/Layout.astro`:

```astro
---
interface Props {
  title?: string;
  description?: string;
}

const { 
  title = "Nora Delgado | Professional Nanny | North Fort Myers, FL",
  description = "Experienced professional nanny offering structured, safe, and socialized childcare in North Fort Myers and Cape Coral, Florida. Data-driven approach with developmental focus."
} = Astro.props;

import '../styles/global.css';
---

<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="description" content={description} />
    <meta name="author" content="Nora Delgado" />
    
    <!-- Open Graph -->
    <meta property="og:title" content={title} />
    <meta property="og:description" content={description} />
    <meta property="og:type" content="website" />
    <meta property="og:locale" content="en_US" />
    
    <!-- Favicon -->
    <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
    
    <!-- Preconnect to fonts -->
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    
    <title>{title}</title>
    
    <!-- Local Business Schema -->
    <script type="application/ld+json">
      {
        "@context": "https://schema.org",
        "@type": "LocalBusiness",
        "name": "Nora Delgado - Professional Nanny",
        "description": "Professional nanny services with early childhood development focus",
        "telephone": "+1-813-618-9252",
        "address": {
          "@type": "PostalAddress",
          "addressLocality": "North Fort Myers",
          "addressRegion": "FL",
          "addressCountry": "US"
        },
        "priceRange": "$$"
      }
    </script>
  </head>
  <body>
    <a href="#main" class="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 bg-primary-600 text-white px-4 py-2 rounded">
      Skip to main content
    </a>
    
    <slot />
  </body>
</html>
```

---

## Phase 6: Create UI Components

### Step 6.1: Button Component

Create `src/components/ui/Button.astro`:

```astro
---
interface Props {
  href?: string;
  variant?: 'primary' | 'secondary';
  size?: 'sm' | 'md' | 'lg';
  class?: string;
}

const { 
  href, 
  variant = 'primary', 
  size = 'md',
  class: className = '' 
} = Astro.props;

const baseStyles = "inline-flex items-center justify-center font-semibold rounded-full transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2";

const variants = {
  primary: "bg-accent-500 text-white hover:bg-accent-600 focus:ring-accent-500 shadow-lg hover:shadow-xl hover:-translate-y-0.5",
  secondary: "bg-primary-500 text-white hover:bg-primary-600 focus:ring-primary-500"
};

const sizes = {
  sm: "px-4 py-2 text-sm",
  md: "px-6 py-3 text-base",
  lg: "px-8 py-4 text-lg"
};

const classes = `${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`;
---

{href ? (
  <a href={href} class={classes}>
    <slot />
  </a>
) : (
  <button class={classes}>
    <slot />
  </button>
)}
```

### Step 6.2: Card Component

Create `src/components/ui/Card.astro`:

```astro
---
interface Props {
  class?: string;
}

const { class: className = '' } = Astro.props;
---

<div class={`bg-white rounded-2xl shadow-lg p-6 md:p-8 ${className}`}>
  <slot />
</div>
```

### Step 6.3: Section Heading Component

Create `src/components/ui/SectionHeading.astro`:

```astro
---
interface Props {
  title: string;
  subtitle?: string;
  centered?: boolean;
}

const { title, subtitle, centered = true } = Astro.props;
---

<div class={`mb-12 ${centered ? 'text-center' : ''}`}>
  <h2 class="text-3xl md:text-4xl text-charcoal mb-4">{title}</h2>
  {subtitle && (
    <p class="text-lg text-gray-600 max-w-2xl mx-auto">{subtitle}</p>
  )}
</div>
```

---

## Phase 7: Create Section Components

### Step 7.1: Hero Section

Create `src/components/sections/Hero.astro`:

```astro
---
import { Image } from 'astro:assets';
import Button from '../ui/Button.astro';
import { contactInfo } from '@/data/site';
import heroImage from '@/assets/images/pic1.jpg';
---

<section id="hero" class="relative bg-gradient-to-b from-cream to-primary-50 section-padding overflow-hidden">
  <div class="container-custom">
    <div class="grid lg:grid-cols-2 gap-12 items-center">
      <!-- Content -->
      <div class="order-2 lg:order-1">
        <h1 class="text-4xl md:text-5xl lg:text-6xl text-charcoal mb-6 text-balance">
          Professional Nanny & Early Childhood Development
        </h1>
        <p class="text-xl text-gray-600 mb-8 leading-relaxed">
          Providing a structured, safe, and socialized environment for your child. 
          Nurturing care that feels like family.
        </p>
        
        <div class="flex flex-col sm:flex-row gap-4 mb-8">
          <Button href={`tel:${contactInfo.phone}`} size="lg">
            Let's Connect
          </Button>
          <Button href="#about" variant="secondary" size="lg">
            Learn More
          </Button>
        </div>
        
        <div class="flex flex-wrap gap-6 text-gray-600">
          <div class="flex items-center gap-2">
            <span class="text-2xl">📍</span>
            <span>{contactInfo.location}</span>
          </div>
          <div class="flex items-center gap-2">
            <span class="text-2xl">📱</span>
            <a href={`tel:${contactInfo.phone}`} class="hover:text-accent-600 transition-colors">
              {contactInfo.phoneFormatted}
            </a>
          </div>
        </div>
      </div>
      
      <!-- Image -->
      <div class="order-1 lg:order-2">
        <div class="relative">
          <div class="absolute inset-0 bg-primary-200 rounded-3xl transform rotate-3"></div>
          <Image 
            src={heroImage}
            alt="Nora engaging with children through play-based learning"
            class="relative rounded-3xl shadow-2xl object-cover w-full aspect-[4/5]"
            widths={[400, 800, 1200]}
            sizes="(max-width: 1024px) 100vw, 50vw"
            loading="eager"
            decoding="async"
          />
        </div>
      </div>
    </div>
  </div>
</section>
```

### Step 7.2: Socialization Model Section

Create `src/components/sections/SocializationModel.astro`:

```astro
---
import Card from '../ui/Card.astro';
import SectionHeading from '../ui/SectionHeading.astro';
---

<section id="about" class="section-padding bg-white">
  <div class="container-custom">
    <SectionHeading 
      title="A Unique Advantage: The Peer Socialization Model"
      subtitle="Your child gains the best of both worlds — social development with private care safety"
    />
    
    <div class="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
      <Card class="border-l-4 border-primary-500">
        <div class="text-4xl mb-4">👶</div>
        <h3 class="text-xl font-semibold mb-3 font-sans">Social Development</h3>
        <p class="text-gray-600 leading-relaxed">
          I provide care alongside my own 9-month-old daughter. Your child gains a consistent 
          playmate to learn social cues, parallel play, and sharing — mirroring the benefits 
          of a daycare without the chaos.
        </p>
      </Card>
      
      <Card class="border-l-4 border-accent-500">
        <div class="text-4xl mb-4">🏠</div>
        <h3 class="text-xl font-semibold mb-3 font-sans">Health & Safety</h3>
        <p class="text-gray-600 leading-relaxed">
          Unlike a daycare center, your child is exposed to a controlled, private home 
          environment with strict hygiene standards. A "micro-Montessori" setting with 
          individualized attention.
        </p>
      </Card>
    </div>
    
    <div class="mt-12 text-center max-w-3xl mx-auto">
      <p class="text-lg text-gray-600 italic">
        "My daughter is a happy, well-adjusted baby with regular naps and a predictable schedule. 
        She loves playing with other children, offering your child a constant companion for 
        social development throughout the day."
      </p>
    </div>
  </div>
</section>
```

### Step 7.3: Expertise Section

Create `src/components/sections/Expertise.astro`:

```astro
---
import { Image } from 'astro:assets';
import SectionHeading from '../ui/SectionHeading.astro';
import { services } from '@/data/site';
import expertiseImage from '@/assets/images/pic2.jpg';
---

<section id="expertise" class="section-padding bg-primary-50">
  <div class="container-custom">
    <SectionHeading 
      title="Experience & Expertise"
      subtitle="Professional caregiver with a data-driven approach to child development"
    />
    
    <div class="grid lg:grid-cols-2 gap-12 items-center">
      <!-- Image -->
      <div class="order-2 lg:order-1">
        <Image 
          src={expertiseImage}
          alt="Children engaged in educational play activities"
          class="rounded-2xl shadow-xl object-cover w-full aspect-[4/3]"
          widths={[400, 800]}
          sizes="(max-width: 1024px) 100vw, 50vw"
          loading="lazy"
        />
      </div>
      
      <!-- Content -->
      <div class="order-1 lg:order-2">
        <div class="prose prose-lg mb-8">
          <p class="text-gray-700 leading-relaxed">
            I cared for a wonderful boy from <strong>6 months through age 3</strong>, building a nurturing 
            routine filled with reading, puzzles, LEGO building, and daily park adventures. I understand 
            the developmental milestones and individual needs of each age and stage.
          </p>
          <p class="text-gray-700 leading-relaxed">
            As a graduate in <strong>Data Science and Analytics</strong>, I bring an analytical approach 
            to childcare — tracking sleep windows, nutritional intake, and developmental leaps to optimize 
            your child's schedule. I maintain detailed logs of feeding schedules, daily activities, and 
            rest periods.
          </p>
        </div>
        
        <!-- Activities Grid -->
        <div class="grid grid-cols-2 gap-4">
          {services.map((service) => (
            <div class="bg-white rounded-xl p-4 shadow-md">
              <div class="text-3xl mb-2">{service.icon}</div>
              <h3 class="font-semibold text-charcoal mb-1">{service.title}</h3>
              <p class="text-sm text-gray-600">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  </div>
</section>
```

### Step 7.4: Testimonials Section

Create `src/components/sections/Testimonials.astro`:

```astro
---
import SectionHeading from '../ui/SectionHeading.astro';
import { testimonials } from '@/data/testimonials';
---

<section id="testimonials" class="section-padding bg-white">
  <div class="container-custom">
    <SectionHeading 
      title="What Families Say"
      subtitle="Trusted by families in Southwest Florida"
    />
    
    <div class="grid md:grid-cols-3 gap-8">
      {testimonials.map((testimonial) => (
        <div class="bg-cream rounded-2xl p-6 md:p-8 shadow-lg border-l-4 border-accent-400 relative">
          <!-- Quote mark -->
          <div class="absolute top-4 right-6 text-6xl text-primary-200 font-serif leading-none">
            "
          </div>
          
          <blockquote class="relative z-10">
            <p class="text-gray-700 italic mb-6 leading-relaxed">
              "{testimonial.quote}"
            </p>
            
            <footer class="border-t border-gray-200 pt-4">
              <cite class="not-italic">
                <span class="font-semibold text-charcoal block">
                  {testimonial.author}
                </span>
                <span class="text-sm text-gray-500">
                  {testimonial.relationship} of {testimonial.childAge}
                </span>
              </cite>
            </footer>
          </blockquote>
        </div>
      ))}
    </div>
  </div>
</section>
```

### Step 7.5: Certifications Section

Create `src/components/sections/Certifications.astro`:

```astro
---
import SectionHeading from '../ui/SectionHeading.astro';
import { certifications } from '@/data/site';
---

<section id="certifications" class="section-padding bg-primary-50">
  <div class="container-custom">
    <SectionHeading 
      title="Certifications & Qualifications"
    />
    
    <div class="flex flex-wrap justify-center gap-4 md:gap-6">
      {certifications.map((cert) => (
        <div class="bg-white rounded-full px-6 py-3 shadow-md flex items-center gap-3">
          <span class="text-2xl">{cert.icon}</span>
          <span class="font-medium text-charcoal">{cert.title}</span>
        </div>
      ))}
    </div>
  </div>
</section>
```

### Step 7.6: Contact Section

Create `src/components/sections/Contact.astro`:

```astro
---
import Button from '../ui/Button.astro';
import { contactInfo } from '@/data/site';
---

<section id="contact" class="section-padding bg-gradient-to-b from-accent-50 to-accent-100">
  <div class="container-custom text-center">
    <h2 class="text-3xl md:text-4xl text-charcoal mb-4">Ready to Meet?</h2>
    <p class="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
      I'd love to learn about your family and discuss how I can support your childcare needs.
    </p>
    
    <div class="flex flex-col sm:flex-row gap-4 justify-center mb-12">
      <Button href={`tel:${contactInfo.phone}`} size="lg">
        📱 Call {contactInfo.phoneFormatted}
      </Button>
    </div>
    
    <div class="text-gray-600">
      <p class="font-semibold text-charcoal text-xl mb-2">{contactInfo.name}</p>
      <p>📍 {contactInfo.location}</p>
    </div>
  </div>
</section>

<!-- Footer -->
<footer class="bg-charcoal text-white py-8">
  <div class="container-custom text-center">
    <p class="text-gray-400">
      © {new Date().getFullYear()} {contactInfo.name}. All rights reserved.
    </p>
  </div>
</footer>
```

---

## Phase 8: Assemble Main Page

### Step 8.1: Create Index Page

Create `src/pages/index.astro`:

```astro
---
import Layout from '@/layouts/Layout.astro';
import Hero from '@/components/sections/Hero.astro';
import SocializationModel from '@/components/sections/SocializationModel.astro';
import Expertise from '@/components/sections/Expertise.astro';
import Testimonials from '@/components/sections/Testimonials.astro';
import Certifications from '@/components/sections/Certifications.astro';
import Contact from '@/components/sections/Contact.astro';
---

<Layout>
  <main id="main">
    <Hero />
    <SocializationModel />
    <Expertise />
    <Testimonials />
    <Certifications />
    <Contact />
  </main>
</Layout>
```

---

## Phase 9: Add Static Assets

### Step 9.1: Create Favicon

Create `public/favicon.svg`:

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
  <text y=".9em" font-size="90">👶</text>
</svg>
```

### Step 9.2: Security Headers

Create `public/_headers`:

```
/*
  X-Frame-Options: DENY
  X-Content-Type-Options: nosniff
  Referrer-Policy: strict-origin-when-cross-origin
```

---

## Phase 10: Local Development & Testing

### Step 10.1: Start Development Server

```powershell
# Start dev server
pnpm dev

# Opens at http://localhost:4321
```

### Step 10.2: Verify All Sections

Checklist:
- [ ] Hero section displays with image
- [ ] Socialization model section explains value prop
- [ ] Expertise section shows activities
- [ ] All 3 testimonials display correctly
- [ ] Certifications show as pills
- [ ] Contact section has working phone link
- [ ] Mobile responsive (test at 375px width)
- [ ] All images load properly

### Step 10.3: Run Type Checking

```powershell
pnpm astro check
```

### Step 10.4: Build for Production

```powershell
# Build static site
pnpm build

# Preview production build
pnpm preview
```

### Step 10.5: Lighthouse Audit

1. Open Chrome DevTools (F12)
2. Go to Lighthouse tab
3. Run audit for Mobile
4. Target: 100/100 on all metrics

---

## Phase 11: Deployment

### Step 11.1: Initialize Git Repository

```powershell
# Initialize git (if not already done)
git init

# Create .gitignore
@"
node_modules
dist
.astro
"@ | Out-File -FilePath ".gitignore" -Encoding UTF8

# Add all files
git add .

# Initial commit
git commit -m "Initial commit: Nora Delgado nanny portfolio website"
```

### Step 11.2: Create GitHub Repository

```powershell
# Using GitHub CLI (install if needed: winget install GitHub.cli)
gh repo create nora-nanny-portfolio --public --source=. --push
```

### Step 11.3: Deploy to Cloudflare Pages

1. Go to [Cloudflare Dashboard](https://dash.cloudflare.com)
2. Select **Pages** → **Create a project**
3. Connect your GitHub account
4. Select the `nora-nanny-portfolio` repository
5. Configure build settings:
   - **Framework preset**: Astro
   - **Build command**: `pnpm build`
   - **Build output directory**: `dist`
   - **Node.js version**: `20`
6. Click **Save and Deploy**

### Step 11.4: Configure Custom Domain (Optional)

1. In Cloudflare Pages, go to **Custom domains**
2. Add your domain (e.g., `norananny.com`)
3. Follow DNS configuration steps

---

## Phase 12: Post-Launch

### Step 12.1: Submit to Search Engines

```powershell
# Sitemap is auto-generated at /sitemap-index.xml
# Submit to Google Search Console: https://search.google.com/search-console
# Submit to Bing Webmaster Tools: https://www.bing.com/webmasters
```

### Step 12.2: Monitor Performance

- Cloudflare Analytics (free, privacy-focused)
- Check Core Web Vitals in Search Console

### Step 12.3: Content Updates

To update testimonials or content:
1. Edit files in `src/data/`
2. Commit and push to GitHub
3. Cloudflare automatically rebuilds and deploys

---

## Quick Reference Commands

| Task | Command |
|------|---------|
| Start dev server | `pnpm dev` |
| Build for production | `pnpm build` |
| Preview production build | `pnpm preview` |
| Type check | `pnpm astro check` |
| Update dependencies | `pnpm update` |

---

## Troubleshooting

### Images Not Loading

Ensure images are in `src/assets/images/` (not `public/`) for Astro's image optimization.

### TypeScript Path Errors

Verify `tsconfig.json` has correct path mappings and restart the dev server.

### Build Failures on Cloudflare

Check that Node.js version is set to 20 in Cloudflare Pages settings.

---

*Implementation plan complete. Follow phases 1-12 sequentially for a smooth build process.*
