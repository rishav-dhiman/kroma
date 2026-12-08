<div align="center">

# kroma.

**Turn raw screenshots and code snippets into studio-grade frames, right in your browser.**

**[Launch Live Studio →](https://kroma-frame-studio.vercel.app/)**

![kroma. — Screenshot & Code Frame Studio](./public/banner.webp)

`100% Client-Side` · `Zero Sign-Up` · `2× Retina Export` · `Gallery White Studio`

</div>

---

## Overview

**Kroma** is a browser-native screenshot and code frame studio built for developers, designers, and indie makers. Drop any image, paste from clipboard (`Ctrl+V`), write syntax-highlighted code, or capture a live URL—then style it with device mockups, mesh gradients, 3D perspective tilt, and film grain.

Everything renders locally in your browser. Your files never leave your device.

---

## Studio Capabilities

| Area                   | Capabilities                                                                                                   |
| :--------------------- | :------------------------------------------------------------------------------------------------------------- |
| **Frame Styles**       | Browser, Terminal, Code Editor, Minimal Card, Laptop, and Phone mockups                                        |
| **Canvas & Mesh**      | 12+ curated mesh gradients, solid colors, custom gradients, film grain, `16:9` / `4:3` / `1:1` / `9:16` ratios |
| **Precision Controls** | 3D perspective tilt, separate X/Y padding, corner radius, window dots, custom headers, and watermarks          |
| **Code & URL Capture** | Syntax-highlighted code rendering via Shiki and live URL capture via `/api/capture`                            |
| **Export & Presets**   | One-click 2× Retina WebP, lossless PNG, JPEG, shareable layout URLs, and local **Saved Presets**               |

---

## Keyboard Shortcuts

| Shortcut               | Action                                           |
| :--------------------- | :----------------------------------------------- |
| `Ctrl + V` / `Cmd + V` | Paste screenshot directly from clipboard         |
| `Drag & Drop`          | Drop any `PNG`, `JPG`, or `WebP` onto the canvas |
| `Escape`               | Close active dropdowns or preset modal           |

---

## Project Structure

```text
src/
├── app/
│   ├── api/capture/        # Live URL capture endpoint
│   ├── studio/             # Interactive studio workspace
│   ├── opengraph-image.tsx # Dynamic 1200×630 social preview card
│   ├── layout.tsx          # DM Sans + Geist Mono + Vercel Analytics
│   └── page.tsx            # Gallery White landing page
└── components/
    ├── canvas/             # Frame stage & mesh background renderer
    ├── frames/             # Browser, Terminal, Code, Laptop & Phone frames
    ├── landing/            # HeroShowcase, BeforeAfterShowcase, StudioControlsPreview
    └── studio/             # StudioShell, Saved Presets & export controls
```

---

## Tech Stack

- **Framework**: Next.js 16.5.0 (App Router, Turbopack)
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4 (`DM Sans Variable` & `Geist Mono Variable`)
- **Rendering**: Shiki + HTML5 Canvas (`html-to-image`)
- **Analytics**: `@vercel/analytics` (cookieless)

---

## Getting Started

```bash
# Install dependencies
pnpm install

# Start the development server
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Verification

```bash
pnpm lint
pnpm build
```

---

## Deployment

1. Import the repository on [Vercel](https://vercel.com) and click **Deploy**.
2. Set `NEXT_PUBLIC_SITE_URL` in **Project Settings → Environment Variables** to your production domain so dynamic Open Graph images (`/opengraph-image`) resolve cleanly.
3. Enable **Analytics** in the Vercel dashboard to track unique visitors without cookies.
