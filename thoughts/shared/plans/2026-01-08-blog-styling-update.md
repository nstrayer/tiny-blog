# Blog Styling Update Implementation Plan

## Overview

Transform the tiny-blog styling to match the sophisticated, print-inspired aesthetic of the personal site, including navy-cream color palette, paper textures, stippled patterns, and refined micro-interactions.

## Current State Analysis

The blog currently uses:
- **Colors**: Yellow/orange "main" palette + stone neutrals
- **Fonts**: Montserrat (layout.tsx) and Lato (tailwind.config.js)
- **Styling**: Basic Tailwind utilities with minimal custom CSS
- **Dark Mode**: Simple RGB value switching
- **Components**: Standard React components with inline Tailwind classes

### Key Discoveries:
- Blog uses Next.js 13 App Router at `/app` directory
- Tailwind config at `tailwind.config.js` needs conversion to OKLCH colors
- Global styles at `app/globals.css` are minimal
- Components are already well-structured, just need styling updates

## Desired End State

A blog that matches the personal site's aesthetic with:
- Navy-cream OKLCH color palette with sophisticated theming
- Paper-like background textures with grain effects
- Stippled patterns on buttons and interactive elements
- DM Sans + Bitter font combination
- Smooth micro-interactions and animations
- Print-inspired design with bold borders

### Success Verification:
- Visual consistency between blog and personal site
- Smooth dark mode transitions
- All interactive elements have refined hover states
- Typography matches personal site styling
- Performance remains optimal

## What We're NOT Doing

- **Not migrating to Astro** - keeping Next.js architecture
- **Not implementing WebGL backgrounds** - too heavy for a blog
- **Not adding complex animation libraries** - using CSS only
- **Not changing blog functionality** - purely visual updates
- **Not modifying content structure** - keeping existing markdown/post system

## Implementation Approach

We'll update the styling in phases, starting with foundational changes (colors, fonts) and progressing to sophisticated effects (textures, animations). Each phase is independently testable to ensure no regressions.

## Phase 1: Color System and Typography

### Overview
Replace the current color palette with OKLCH-based navy-cream theme and update typography to match personal site.

### Changes Required:

#### 1. Tailwind Configuration
**File**: `tailwind.config.js`
**Changes**: Convert to OKLCH color system using CSS custom properties

```javascript
import defaultTheme from 'tailwindcss/defaultTheme';

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['DM Sans', ...defaultTheme.fontFamily.sans],
        serif: ['Bitter', ...defaultTheme.fontFamily.serif],
      },
      colors: {
        background: 'oklch(var(--background) / <alpha-value>)',
        foreground: 'oklch(var(--foreground) / <alpha-value>)',
        card: {
          DEFAULT: 'oklch(var(--card) / <alpha-value>)',
          foreground: 'oklch(var(--card-foreground) / <alpha-value>)',
        },
        popover: {
          DEFAULT: 'oklch(var(--popover) / <alpha-value>)',
          foreground: 'oklch(var(--popover-foreground) / <alpha-value>)',
        },
        primary: {
          DEFAULT: 'oklch(var(--primary) / <alpha-value>)',
          foreground: 'oklch(var(--primary-foreground) / <alpha-value>)',
        },
        secondary: {
          DEFAULT: 'oklch(var(--secondary) / <alpha-value>)',
          foreground: 'oklch(var(--secondary-foreground) / <alpha-value>)',
        },
        muted: {
          DEFAULT: 'oklch(var(--muted) / <alpha-value>)',
          foreground: 'oklch(var(--muted-foreground) / <alpha-value>)',
        },
        accent: {
          DEFAULT: 'oklch(var(--accent) / <alpha-value>)',
          foreground: 'oklch(var(--accent-foreground) / <alpha-value>)',
        },
        destructive: {
          DEFAULT: 'oklch(var(--destructive) / <alpha-value>)',
          foreground: 'oklch(var(--destructive-foreground) / <alpha-value>)',
        },
        border: 'oklch(var(--border) / <alpha-value>)',
        input: 'oklch(var(--input) / <alpha-value>)',
        ring: 'oklch(var(--ring) / <alpha-value>)',
      },
      borderRadius: {
        lg: 'var(--radius)',
        md: 'calc(var(--radius) - 2px)',
        sm: 'calc(var(--radius) - 4px)',
      },
    },
  },
  plugins: [require('@tailwindcss/typography')],
};
```

#### 2. Global CSS Variables
**File**: `app/globals.css`
**Changes**: Add OKLCH color definitions and font imports

```css
@import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;700&family=Bitter:wght@400;600;700&display=swap');
@tailwind base;
@tailwind components;
@tailwind utilities;

@layer base {
  :root {
    --radius: 0.25rem;

    /* Light mode - Paper-like warm off-white with navy text */
    --background: 0.965 0.008 85;
    --foreground: 0.32 0.12 245;
    --card: 0.975 0.006 85;
    --card-foreground: 0.32 0.12 245;
    --popover: 0.975 0.006 85;
    --popover-foreground: 0.32 0.12 245;
    --primary: 0.32 0.12 245;
    --primary-foreground: 0.965 0.008 85;
    --secondary: 0.94 0.01 85;
    --secondary-foreground: 0.32 0.12 245;
    --muted: 0.92 0.008 85;
    --muted-foreground: 0.45 0.08 245;
    --accent: 0.90 0.012 85;
    --accent-foreground: 0.32 0.12 245;
    --destructive: 0.577 0.245 27.325;
    --border: 0.32 0.12 245 / 0.15;
    --input: 0.32 0.12 245 / 0.15;
    --ring: 0.32 0.12 245;

    /* Stippled patterns */
    --stipple-light: radial-gradient(
      circle at center,
      oklch(0.965 0.008 85) 1px,
      transparent 1px
    );
    --stipple-dark: radial-gradient(
      circle at center,
      oklch(0.32 0.12 245) 1px,
      transparent 1px
    );
  }

  .dark {
    /* Dark mode - Deep navy with cream text */
    --background: 0.18 0.06 245;
    --foreground: 0.92 0.02 85;
    --card: 0.22 0.07 245;
    --card-foreground: 0.92 0.02 85;
    --popover: 0.22 0.07 245;
    --popover-foreground: 0.92 0.02 85;
    --primary: 0.75 0.10 245;
    --primary-foreground: 0.18 0.06 245;
    --secondary: 0.28 0.06 245;
    --secondary-foreground: 0.92 0.02 85;
    --muted: 0.28 0.06 245;
    --muted-foreground: 0.72 0.08 85;
    --accent: 0.32 0.07 245;
    --accent-foreground: 0.92 0.02 85;
    --destructive: 0.704 0.191 22.216;
    --border: 0.92 0.02 85 / 0.15;
    --input: 0.92 0.02 85 / 0.15;
    --ring: 0.65 0.08 245;

    /* Dark mode stippled patterns */
    --stipple-light: radial-gradient(
      circle at center,
      oklch(0.18 0.06 245) 1px,
      transparent 1px
    );
    --stipple-dark: radial-gradient(
      circle at center,
      oklch(0.92 0.02 85) 1px,
      transparent 1px
    );
  }
}

@layer base {
  * {
    @apply border-border outline-ring/50;
  }

  html {
    @apply antialiased;
    transition: color 0.3s ease, background-color 0.3s ease;
  }

  body {
    @apply bg-background text-foreground font-sans;
    transition: color 0.3s ease;
    font-feature-settings: 'rlig' 1, 'calt' 1;
    letter-spacing: -0.01em;
  }

  h1, h2, h3, h4, h5, h6 {
    @apply font-serif font-semibold;
    letter-spacing: -0.02em;
  }
}
```

#### 3. Layout Typography Update
**File**: `app/layout.tsx`
**Changes**: Remove Montserrat import since we're using Google Fonts in CSS

### Success Criteria:

#### Automated Verification:
- [ ] Build succeeds: `npm run build`
- [ ] No TypeScript errors: `npm run lint`
- [ ] Development server starts: `npm run dev`

#### Manual Verification:
- [ ] Fonts load correctly (DM Sans for body, Bitter for headings)
- [ ] Colors display correctly in light mode (warm cream background, navy text)
- [ ] Dark mode toggle works (deep navy background, cream text)
- [ ] No flash of unstyled content on page load

**Implementation Note**: After completing this phase and all automated verification passes, pause here for manual confirmation before proceeding to Phase 2.

---

## Phase 2: Paper Texture and Background Effects

### Overview
Add paper-like texture with grain filter to create the print-inspired background aesthetic.

### Changes Required:

#### 1. Background Component
**File**: `components/Background.tsx` (new file)
**Changes**: Create background component with paper texture

```tsx
'use client';

export default function Background() {
  return (
    <>
      {/* SVG filter for paper grain */}
      <svg className="fixed inset-0 pointer-events-none" aria-hidden="true">
        <filter id="paper-grain">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.4"
            numOctaves="4"
            result="noise"
            seed="1"
          />
          <feColorMatrix
            in="noise"
            type="saturate"
            values="0"
            result="desaturated"
          />
          <feComponentTransfer in="desaturated">
            <feFuncA type="discrete" tableValues="0 .5 .5 .5 .5 1" />
          </feComponentTransfer>
          <feBlend mode="multiply" in2="SourceGraphic" />
        </filter>
      </svg>

      {/* Background layers */}
      <div className="fixed inset-0 pointer-events-none" aria-hidden="true">
        <div className="absolute inset-0 bg-background">
          <div className="absolute inset-0 opacity-[0.015]">
            <div className="absolute top-[30%] left-[20%] w-[60%] h-[60%] bg-gradient-radial from-foreground/10 to-transparent rounded-full blur-3xl" />
            <div className="absolute bottom-[20%] right-[20%] w-[50%] h-[50%] bg-gradient-radial from-foreground/10 to-transparent rounded-full blur-3xl" />
          </div>
        </div>
        <div
          className="absolute inset-0 opacity-[0.09] dark:opacity-[0.06]"
          style={{
            background: 'oklch(var(--background))',
            filter: 'url(#paper-grain)',
          }}
        />
      </div>
    </>
  );
}
```

#### 2. Layout Integration
**File**: `app/layout.tsx`
**Changes**: Add Background component to root layout

```tsx
import Background from '@/components/Background';

// In the body section:
<body className={`${montserrat.className} antialiased`}>
  <Background />
  <Navbar />
  {children}
</body>
```

### Success Criteria:

#### Automated Verification:
- [ ] Build succeeds: `npm run build`
- [ ] No TypeScript errors: `npm run lint`

#### Manual Verification:
- [ ] Paper texture visible on all pages
- [ ] Texture opacity adjusts in dark mode
- [ ] No performance issues from SVG filters
- [ ] Background doesn't interfere with content readability

---

## Phase 3: Component Styling Updates

### Overview
Update all components to use the new color system and add print-inspired styling.

### Changes Required:

#### 1. Navbar Component
**File**: `components/Navbar.tsx`
**Changes**: Update with paper texture and stippled nav links

```tsx
// Add classes for paper texture and update styling
className="fixed top-0 w-full bg-background/95 backdrop-blur-sm border-b-2 border-foreground z-50"

// Update nav links with stippled underline effect
className="nav-link-stipple relative px-4 py-2 text-foreground font-medium hover:text-primary transition-colors"
```

#### 2. PostPreview Component
**File**: `components/PostPreview.tsx`
**Changes**: Add bold borders and refined styling

```tsx
className="block p-6 bg-card border-2 border-foreground rounded-lg hover:shadow-lg transition-all duration-200 hover:-translate-y-1"

// Title styling
className="text-2xl font-serif font-bold text-foreground mb-2"

// Description
className="text-muted-foreground leading-relaxed"

// Date
className="text-sm text-muted-foreground"
```

#### 3. Global CSS Additions
**File**: `app/globals.css`
**Changes**: Add component-specific styles

```css
@layer components {
  /* Navigation link with animated stippled underline */
  .nav-link-stipple::after {
    content: '';
    position: absolute;
    bottom: 0;
    left: 50%;
    transform: translateX(-50%);
    width: 0;
    height: 4px;
    background-image: var(--stipple-dark);
    background-size: 4px 4px;
    transition: width 0.2s cubic-bezier(0.34, 1.56, 0.64, 1);
  }

  .nav-link-stipple:hover::after {
    width: 100%;
    left: 0;
    transform: translateX(0);
  }

  /* Blog article typography */
  .blog-article {
    @apply prose prose-lg max-w-none;
  }

  .blog-article h1,
  .blog-article h2,
  .blog-article h3 {
    @apply font-serif text-foreground;
  }

  .blog-article p {
    @apply text-foreground/90 leading-relaxed;
  }

  .blog-article a {
    @apply text-primary underline underline-offset-2 hover:text-primary/80;
  }

  .blog-article code {
    @apply bg-muted px-1.5 py-0.5 rounded text-sm;
  }

  .blog-article pre {
    @apply bg-card border-2 border-foreground rounded-lg;
  }
}
```

### Success Criteria:

#### Automated Verification:
- [ ] Build succeeds: `npm run build`
- [ ] All components render without errors

#### Manual Verification:
- [ ] Navigation has paper texture overlay
- [ ] Nav links show stippled underline on hover
- [ ] Post cards have bold borders and hover effects
- [ ] Typography hierarchy is clear and readable
- [ ] Code blocks styled consistently

---

## Phase 4: Micro-interactions and Polish

### Overview
Add sophisticated hover effects, transitions, and button styling to complete the print-inspired aesthetic.

### Changes Required:

#### 1. Button Styles
**File**: `app/globals.css`
**Changes**: Add stippled button effects

```css
@layer components {
  /* Button base styles */
  .btn {
    @apply px-5 py-2 rounded font-medium transition-all duration-200;
    @apply hover:scale-[1.02] active:scale-[0.98];
  }

  /* Primary button with stipple effect */
  .btn-primary {
    @apply bg-foreground text-background;
    position: relative;
  }

  .btn-primary::before {
    content: '';
    position: absolute;
    inset: 0;
    background-image: var(--stipple-light);
    background-size: 6px 6px;
    opacity: 0;
    transition: opacity 0.2s ease;
    border-radius: inherit;
  }

  .btn-primary:hover::before {
    opacity: 0.18;
  }

  /* Outline button */
  .btn-outline {
    @apply border-2 border-foreground bg-transparent text-foreground;
    position: relative;
  }

  .btn-outline::before {
    content: '';
    position: absolute;
    inset: 0;
    background-image: var(--stipple-dark);
    background-size: 6px 6px;
    opacity: 0;
    transition: opacity 0.2s ease;
    border-radius: inherit;
  }

  .btn-outline:hover::before {
    opacity: 0.15;
  }
}

/* Micro-interactions */
@layer utilities {
  /* Respect reduced motion */
  @media (prefers-reduced-motion: reduce) {
    * {
      animation-duration: 0.01ms !important;
      animation-iteration-count: 1 !important;
      transition-duration: 0.01ms !important;
      scroll-behavior: auto !important;
    }
  }
}
```

#### 2. Dark Mode Script
**File**: `app/layout.tsx`
**Changes**: Add script to prevent flash of wrong theme

```tsx
// Add before closing </head>
<script
  dangerouslySetInnerHTML={{
    __html: `
      (function() {
        const theme = localStorage.getItem('theme') ||
          (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
        if (theme === 'dark') {
          document.documentElement.classList.add('dark');
        }
      })();
    `,
  }}
/>
```

#### 3. SocialLinks Update
**File**: `components/SocialLinks.tsx`
**Changes**: Add hover animations

```tsx
// Update link classes
className="inline-flex items-center gap-2 text-foreground hover:text-primary transition-all duration-200 hover:-translate-y-0.5"

// Icon wrapper
className="transition-transform duration-200 hover:rotate-[-5deg] hover:scale-110"
```

### Success Criteria:

#### Automated Verification:
- [ ] Build succeeds: `npm run build`
- [ ] Production build works: `npm run build && npm start`

#### Manual Verification:
- [ ] Buttons show stippled overlay on hover
- [ ] All interactive elements have smooth transitions
- [ ] Dark mode switches without flash
- [ ] Reduced motion preference is respected
- [ ] Social links have playful hover effects

---

## Testing Strategy

### Visual Testing:
1. Compare side-by-side with personal site in both light/dark modes
2. Test on different screen sizes (mobile, tablet, desktop)
3. Verify all interactive states (hover, focus, active)
4. Check print preview to ensure print-inspired aesthetic translates

### Performance Testing:
1. Lighthouse score should remain above 90
2. No layout shift from font loading
3. SVG filters don't cause rendering lag
4. Dark mode toggle is instant

### Browser Testing:
1. Chrome/Edge (Chromium)
2. Firefox
3. Safari
4. Mobile browsers (iOS Safari, Chrome Mobile)

### Accessibility Testing:
1. Keyboard navigation works throughout
2. Screen reader compatibility maintained
3. Color contrast meets WCAG AA standards
4. Reduced motion preference respected

## Migration Notes

No data migration needed as this is purely a styling update. However:
- Clear browser cache after deployment to ensure new styles load
- Consider adding a note in the next blog post about the visual refresh
- Update any screenshots in README or documentation

## References

- Personal site source: `personal-site/nstrayer.github.io/src/`
- Original blog styling: `app/globals.css`, `tailwind.config.js`
- Personal site components: `personal-site/nstrayer.github.io/src/components/`
- Color system reference: `personal-site/nstrayer.github.io/src/styles/global.css`
