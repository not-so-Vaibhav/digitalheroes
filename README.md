# PixelShrink

Compress images instantly. 100% private. Everything happens in your browser.

PixelShrink is a premium, client-only image compression web app built with Next.js 15, React 19, TypeScript, Tailwind CSS, shadcn-style primitives, Lucide icons, Framer Motion, React Hook Form, and Zod. It is designed as a portfolio-quality hiring assessment project with production-grade UX, accessibility, and maintainable architecture.

## Overview

PixelShrink lets users drag, browse, or paste images and compress them locally with the Canvas API. No file is uploaded, stored on a server, or sent through an API route. The product includes a complete landing page plus a rich compressor workspace with previews, comparison controls, metadata, presets, custom filenames, persisted preferences, and local-only recent compression stats.

## Features

- Drag and drop, browse, and clipboard paste upload flows
- PNG, JPEG, WEBP, and AVIF input support
- Quality, scale, preset, format, and filename controls
- Maximum Quality, Balanced, and Smallest File presets
- Instant original and compressed previews
- Before and after comparison slider
- Zoom and fullscreen preview
- Original metadata, output metadata, compression percentage, size savings, and upload-time estimate
- Download with custom filename
- Copy compressed image to clipboard where supported
- Remove image, reset controls, recompress, and undo last compression
- Keyboard shortcuts for download, reset, and undo
- Local-storage preferences and recent compression history
- Dark mode with system preference support and manual toggle
- Accessible controls, focus states, semantic layout, and reduced-motion support
- SEO metadata, OpenGraph, Twitter card, robots, sitemap, manifest, and structured data
- Vercel-ready static frontend with no backend or API routes

## Screenshots

Add project screenshots after deployment:

- `screenshots/landing-page.png`
- `screenshots/compressor-workspace.png`
- `screenshots/dark-mode.png`
- `screenshots/mobile.png`

## Tech Stack

- Next.js 15 with App Router
- React 19
- TypeScript with strict mode
- Tailwind CSS
- shadcn/ui-inspired local primitives
- Lucide React
- Framer Motion
- React Hook Form
- Zod
- Sonner toasts
- next-themes

## Architecture

PixelShrink is intentionally frontend-only. Image files are validated, decoded, resized, encoded, previewed, copied, and downloaded entirely in browser memory. Application state is kept inside focused React components and reusable hooks. Persistent settings and recent compression summaries use `localStorage`; image blobs are never persisted.

## Folder Structure

```txt
app/
  globals.css
  layout.tsx
  page.tsx
  robots.ts
  sitemap.ts
components/
  compressor/
  landing/
  ui/
constants/
hooks/
lib/
public/
types/
utils/
```

## Installation

```bash
npm install
```

## Running Locally

```bash
npm run dev
```

Open `http://localhost:3000`.

## Quality Checks

```bash
npm run lint
npm run typecheck
npm run build
```

## Deployment

Deploy directly to Vercel. No extra configuration, environment variables, backend services, or API routes are required.

## Performance

- Client-only compression avoids server roundtrips
- App Router metadata and route handlers keep SEO output lightweight
- Focused component boundaries avoid oversized UI files
- Motion is subtle and respects `prefers-reduced-motion`
- Image previews use object URLs and clean up browser resources

## Accessibility

- Semantic sections, headings, buttons, forms, and details elements
- Visible focus indicators
- Keyboard-accessible upload, controls, dialogs, and actions
- Screen-reader labels for icon-only buttons
- Strong contrast in light and dark mode
- Reduced-motion media query support

## Future Improvements

- Optional Web Worker encoder pipeline for extremely large batches
- Multi-image batch compression
- EXIF orientation and metadata preservation toggles
- Side-by-side perceptual quality scoring
- Export presets for CMS and social platforms

## License

MIT
