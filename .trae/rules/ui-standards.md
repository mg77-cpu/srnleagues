---
description: UI Design System, Vercel-style minimalism, and Accessibility standards
globs: "**/*.tsx, **/*.css, tailwind.config.ts"
---
# UI Design & Component Standards

## 1. Design Philosophy
- **Style**: Minimalist, "Vercel-style".
- **Aesthetics**: Zinc-800 borders, glassmorphism effects, subtle shadows.
- **Typography**: Clean sans-serif (Inter/Geist).

## 2. Tech Stack
- **Framework**: Tailwind CSS 4.0.
- **Components**: shadcn/ui (Radix UI based).
- **Icons**: Lucide React.
- **Animation**: Framer Motion (stiffness: 260, damping: 20).

## 3. Mobile-First & Responsive
- **Layout**: Design for mobile screens first, then scale up using `md:`, `lg:` breakpoints.
- **Touch Targets**: Minimum 44x44px for interactive elements.

## 4. Accessibility (A11y)
- **Standards**: WCAG 2.1 AA compliant.
- **Attributes**: Use proper ARIA labels, roles, and semantic HTML.
- **Contrast**: Ensure sufficient color contrast for text and UI elements.
