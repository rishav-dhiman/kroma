# kroma.

**Turn raw screenshots and code snippets into studio-grade frames, right in your browser.**

Kroma is a browser-native screenshot and code frame studio. Everything runs **100% client-side** with zero sign-up, zero uploads, and instant 2× Retina exports.

---

## Features

- **6 Frame Styles**: Browser, Terminal, Code Editor, Minimal Card, Laptop, and Phone mockups.
- **Studio Backgrounds**: 12+ curated mesh gradients, solid colors, custom gradients, and adjustable film grain.
- **Precision Controls**: 3D perspective tilt, separate X/Y padding, corner radius, window dots, custom headers, and watermarks.
- **Code & URL Capture**: Syntax-highlighted code rendering with Shiki, or live URL capture via `/api/capture`.
- **Instant Local Export**: Export 2× Retina WebP, lossless PNG, or JPEG in one click, or share any layout via a single URL.
- **Saved Presets**: Save and apply custom studio configurations locally.

---

## Tech Stack

- **Framework**: Next.js 16.5.0 (App Router, Turbopack)
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4 (`DM Sans Variable` & `Geist Mono Variable`)
- **Rendering**: Shiki + HTML5 Canvas (`html-to-image`)
- **Analytics**: `@vercel/analytics` (cookieless)

---

## Local Development

```bash
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build & Lint

```bash
pnpm lint
pnpm build
```

---

## Deployment

1. Push this repository to GitHub.
2. Import the project on [Vercel](https://vercel.com) and click **Deploy**.
3. Set `NEXT_PUBLIC_SITE_URL` in **Project Settings → Environment Variables** to your production domain so Open Graph images resolve cleanly.
4. Enable **Analytics** in the Vercel dashboard to track unique visitors.
