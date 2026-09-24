# CLAUDE.md

This file provides guidance to Claude Code when working with this repository.

## Commands

```bash
npm run dev      # Start dev server at http://localhost:3000
npm run build    # Production build (includes type checking)
npm start        # Run production build locally
npm run lint     # Run ESLint
```

## Tech Stack

- **Next.js 16** - App Router, React Server Components, Turbopack
- **React 19** - With React Compiler enabled for automatic memoization
- **TypeScript 5** - Strict mode, path aliases (`@/*` → `./src/*`)
- **Tailwind CSS v4** - CSS-based config, CSS variables
- **shadcn/ui** - New York style, Lucide icons (configured, not yet in use)

## Project Structure

```
domesticscience-co/
├── src/
│   ├── app/                    # Next.js App Router
│   │   ├── layout.tsx          # Root layout, font loading, metadata
│   │   ├── page.tsx            # Landing page
│   │   └── globals.css         # Tailwind config, design tokens
│   ├── components/
│   │   ├── theme-provider.tsx  # next-themes provider (system default)
│   │   └── theme-toggle.tsx    # Fixed bottom-right light/dark toggle
│   └── lib/
│       └── utils.ts            # cn() helper for className merging
├── public/                     # Static assets
├── components.json             # shadcn/ui configuration
├── next.config.ts              # Next.js config (React Compiler enabled)
├── tsconfig.json               # TypeScript config with path aliases
├── postcss.config.mjs          # PostCSS with Tailwind v4
└── eslint.config.mjs           # ESLint for Next.js + TypeScript
```

## App Router Files

### `src/app/layout.tsx`
Root layout that:
- Loads IBM Plex fonts (Sans, Serif, Mono) via `next/font/google`
- Exports font CSS variables for Tailwind
- Sets page metadata (title, description)
- Applies antialiasing
- Includes Vercel Analytics

### `src/app/page.tsx`
Centered landing page: title, subtitle, Instagram link.

### `src/app/globals.css`
Tailwind v4 configuration using CSS-based setup:
- `@import "tailwindcss"` - Framework import
- `@theme inline` - Design token definitions
- `:root` / `.dark` - Light and dark color schemes

## Styling System

### Brand palette

| Token | Light | Dark | Use |
|-------|-------|------|-----|
| `--background` | `#ECEAE3` | `#000000` | Page background |
| `--foreground` | `#1C1B18` | `#FFFFFF` | Body text |

Theme follows the system preference by default (`next-themes` with `defaultTheme="system"`). A fixed bottom-right toggle switches between light and dark.

### Fonts

IBM Plex family loaded via `next/font/google`:

| Font | CSS Variable | Tailwind Class | Usage |
|------|--------------|----------------|-------|
| IBM Plex Serif Light | `--font-ibm-plex-serif` | `font-serif font-light` | Title (uppercase), subtitle |
| IBM Plex Mono Light | `--font-ibm-plex-mono` | `font-mono font-light` | Instagram link (uppercase) |
| IBM Plex Sans | `--font-ibm-plex-sans` | `font-sans` | Reserved for future pages |

All weights (100–700) and styles (normal, italic) are available.

### Design Patterns to Maintain

- **External links:** always `target="_blank" rel="noopener noreferrer"`
- **Layout:** vertically and horizontally centered on the viewport
- **Typography:** serif for title/subtitle, mono for the Instagram label
- **Title:** IBM Plex Serif Light, all uppercase, generous letter-spacing
- **Color palette:** light mode cream `#ECEAE3` with dark text; dark mode black `#000000` with white text
- **Theme:** system preference by default; `ThemeToggle` in the bottom-right corner overrides it

## shadcn/ui

Configured but no components installed yet. Configuration in `components.json`:
- **Style:** New York
- **Base color:** Neutral
- **Icons:** Lucide React
- **RSC:** Enabled

### Adding Components
```bash
npx shadcn@latest add button
npx shadcn@latest add card
npx shadcn@latest add [component]
```

Components are copied to `src/components/ui/` and can be customized.

### Path Aliases
- `@/components` - All components
- `@/components/ui` - shadcn/ui components
- `@/lib` - Utilities and helpers
- `@/hooks` - Custom React hooks

## Development Workflow

### Adding Pages
Create files in `src/app/`:
- `src/app/about/page.tsx` → `/about`
- `src/app/journal/page.tsx` → `/journal`

### Adding Components
1. For shadcn/ui: `npx shadcn@latest add [component]`
2. For custom: Create in `src/components/`

## Deployment & Analytics

- Intended for Vercel; `@vercel/analytics` is wired in `layout.tsx`
- `npm run build` runs TypeScript type checking — fix type errors before deploying

## Licensing

- **Source code:** MIT License
- **Written content, images, media:** All rights reserved (© 2026 Amanda Mashburn)
