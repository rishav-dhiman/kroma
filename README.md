<div align="center">

# kroma.

[![Live Demo](https://img.shields.io/badge/Live_Demo-Vercel-000000?style=flat-square&logo=vercel)](https://kroma-frame-studio.vercel.app/)
[![Product Hunt](https://img.shields.io/badge/Product_Hunt-Launched-FF6154?style=flat-square&logo=producthunt&logoColor=white)](https://www.producthunt.com/products/kroma-2?launch=kroma-2)
[![Next.js](https://img.shields.io/badge/Next.js-16-000000?style=flat-square&logo=nextdotjs)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-Strict-3178C6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=flat-square)](https://opensource.org/licenses/MIT)


**Turn raw screenshots and code snippets into studio-grade frames, right in your browser.**

**[Launch Live Studio →](https://kroma-frame-studio.vercel.app/)** · **[View on Product Hunt →](https://www.producthunt.com/products/kroma-2?launch=kroma-2)**

![kroma. — Screenshot & Code Frame Studio](./public/banner.webp)

`Client-Side Editing & Export` · `Zero Sign-Up` · `2× Retina Export` · `Gallery White Studio`

</div>

---

## Overview

**Kroma** is a browser-native screenshot and code frame studio built for developers, designers, and indie makers. Drop any image, paste from clipboard (`Ctrl+V`), write syntax-highlighted code, or capture any live URL—then style it with device mockups, mesh gradients, 3D perspective tilt, and film grain.

Frame editing and export run in your browser, and uploaded images stay on your device. If you use live URL capture, the URL is sent to the capture service to generate a screenshot; production captures are processed by Microlink.

---

## Why I Built Kroma

I started building Kroma while working on my portfolio ([imrishav.in](https://imrishav.in)). I needed a clean way to frame my project previews and code snippets, and after trying a few tools online, none of them felt quite right for the look I wanted.

So I built Kroma to solve it for myself, and then polished it up so anyone else can use it too. It's a free browser-based tool where you can frame screenshots, code, or live webpages without signing up.

---

## Studio Capabilities

| Area                   | Capabilities                                                                                                   |
| :--------------------- | :------------------------------------------------------------------------------------------------------------- |
| **Frame Styles**       | Browser, Terminal, Code Editor, Minimal Card, Laptop, and Phone mockups                                        |
| **Canvas & Mesh**      | 12+ curated mesh gradients, solid colors, custom gradients, film grain, `16:9` / `4:3` / `1:1` / `9:16` ratios |
| **Precision Controls** | 3D perspective tilt, separate X/Y padding, corner radius, window dots, custom headers, and watermarks          |
| **Code & URL Capture** | Syntax-highlighted code via Shiki, fast live URL capture via `/api/capture`, and one-click Force Refresh (`↻`) |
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
public/
├── banner.webp             # GitHub README hero banner
└── og-card.webp            # Social preview card (Open Graph & Twitter)

src/
├── app/
│   ├── api/capture/        # Live URL capture endpoint (cached + on-demand force refresh)
│   ├── studio/             # Interactive studio workspace
│   ├── icon.svg            # Rounded brand favicon
│   ├── robots.ts           # Search engine crawler rules
│   ├── sitemap.ts          # Dynamic XML sitemap
│   ├── layout.tsx          # DM Sans + Geist Mono + SEO metadata & Vercel Analytics
│   └── page.tsx            # Gallery White landing page
└── components/
    ├── canvas/             # Frame stage & mesh background renderer
    ├── frames/             # Browser, Terminal, Code, Laptop & Phone frames
    ├── landing/            # HeroShowcase, BeforeAfterShowcase, StudioControlsPreview
    └── studio/             # StudioShell, Saved Presets & export controls
```

---

## Tech Stack

- **Framework**: Next.js 16.5.0 (App Router, Turbopack, Cache Components)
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
2. Set `NEXT_PUBLIC_SITE_URL` (`https://kroma-frame-studio.vercel.app`) in **Project Settings → Environment Variables** so Open Graph metadata (`og-card.webp`) and `sitemap.xml` resolve cleanly.
3. Enable **Analytics** in the Vercel dashboard to track unique visitors without cookies.
