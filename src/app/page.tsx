import Link from 'next/link';
import { ArrowRight, Layers, Palette, ShieldCheck } from 'lucide-react';
import { Logo } from '@/components/studio/Logo';
import { HeroShowcase } from '@/components/landing/HeroShowcase';
import { BeforeAfterShowcase } from '@/components/landing/BeforeAfterShowcase';
import BlockTextReveal from '@/components/landing/BlockTextReveal';
import { LandingReadyGate } from '@/components/landing/LandingReadyGate';
import { StudioControlsPreview } from '@/components/landing/StudioControlsPreview';

export default function HomePage() {
  return (
    <div className="relative min-h-screen overflow-x-hidden bg-[#FAFAFB] text-zinc-950">
      <LandingReadyGate />
      {/* Subtle Studio Stage Dot-Grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 opacity-45"
        style={{
          backgroundImage: 'radial-gradient(#D4D4D8 1px, transparent 1px)',
          backgroundSize: '24px 24px',
        }}
      />

      {/* Architectural Studio Header */}
      <header className="sticky top-0 z-30 border-b border-[#E4E4E7] bg-[#FAFAFB]">
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-6">
          <Link href="/" className="flex items-center gap-2.5">
            <Logo className="h-8 w-8 shadow-[0_1px_4px_rgba(0,0,0,0.04)]" />
            <span className="text-[18px] font-semibold tracking-[-0.04em] text-zinc-950">
              kroma<span className="text-zinc-400">.</span>
            </span>
          </Link>

          <Link
            href="/studio"
            className="inline-flex h-9 items-center gap-1.5 rounded-full bg-zinc-950 px-4 text-xs font-semibold text-white shadow-sm transition hover:bg-zinc-800 active:scale-[0.98]"
          >
            Open Studio <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </header>

      {/* Asymmetric Editorial Hero */}
      <main className="relative z-10 mx-auto max-w-6xl px-6 pt-10 pb-20 lg:pt-16">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="min-w-0 text-left lg:col-span-5">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#E4E4E7] bg-white px-3.5 py-1 text-xs font-medium text-zinc-600 shadow-[0_1px_2px_rgba(0,0,0,0.03)]">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              <span>Client-Side Editing &amp; Export · No Sign-up</span>
            </div>

            <BlockTextReveal
              text="Turn raw screenshots into studio-grade frames."
              align="left"
              waitForReady
              textColor="#09090B"
              blockColor="#18181B"
              revealType="lines"
              direction="left"
              speed={55}
              font={{
                fontSize: 'clamp(34px, 3.6vw, 48px)',
                fontWeight: 600,
                lineHeight: '1.35',
                letterSpacing: '-0.045em',
              }}
              highlight={[
                {
                  text: 'studio-grade',
                  block: true,
                  color: '#18181B',
                  rounded: 32,
                  textColor: '#FFFFFF',
                },
                {
                  text: 'frames.',
                  block: true,
                  color: '#5C6FFF',
                  rounded: 32,
                  textColor: '#FFFFFF',
                },
              ]}
            />

            <p className="mt-5 max-w-md text-[15px] leading-relaxed text-zinc-600">
              Drop an image, paste code, or capture any URL. Style with device mockups, mesh
              gradients, and 3D tilt, then export at 2× Retina right in your browser.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link
                href="/studio"
                className="inline-flex h-11 items-center gap-2 rounded-full bg-zinc-950 px-7 text-sm font-semibold text-white shadow-sm transition hover:bg-zinc-800 active:scale-[0.98]"
              >
                Open Studio <ArrowRight className="h-4 w-4" />
              </Link>
              <span className="inline-flex h-11 items-center gap-2 rounded-full border border-[#E4E4E7] bg-white px-5 text-xs font-medium text-zinc-600 shadow-[0_1px_2px_rgba(0,0,0,0.03)]">
                Or paste
                <kbd className="rounded border border-zinc-200 bg-zinc-50 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-zinc-700">
                  Ctrl
                </kbd>
                <span>+</span>
                <kbd className="rounded border border-zinc-200 bg-zinc-50 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-zinc-700">
                  V
                </kbd>
              </span>
            </div>
          </div>

          <div className="min-w-0 rounded-2xl border border-[#E4E4E7] bg-white/80 p-2 shadow-[0_8px_30px_rgba(0,0,0,0.04)] lg:col-span-7">
            <HeroShowcase />
          </div>
        </div>

        <BeforeAfterShowcase />

        {/* 3-Column Bento Studio Grid */}
        <section className="mt-24 grid gap-5 border-t border-zinc-200/80 pt-14 md:grid-cols-3">
          <div className="flex flex-col justify-between rounded-2xl border border-zinc-200/80 bg-white p-6 shadow-[0_1px_3px_rgba(0,0,0,0.03)]">
            <div>
              <div className="mb-4 inline-flex h-9 w-9 items-center justify-center rounded-xl border border-zinc-200/80 bg-zinc-50 text-zinc-900">
                <Layers className="h-4 w-4" />
              </div>
              <h2 className="text-sm font-semibold tracking-tight text-zinc-950">
                Frames &amp; Mockups
              </h2>
              <p className="mt-1.5 text-xs leading-relaxed text-zinc-500">
                Switch between Browser, Terminal, Code Editor, Minimal Card, Laptop, and Phone
                mockups, or capture any live URL directly.
              </p>
            </div>
            <div className="mt-5 flex flex-wrap gap-1.5">
              {['Browser', 'Terminal', 'Code', 'Laptop', 'Phone'].map((frame) => (
                <span
                  key={frame}
                  className="rounded-md border border-zinc-200/80 bg-zinc-50 px-2 py-0.5 text-[11px] font-medium text-zinc-600"
                >
                  {frame}
                </span>
              ))}
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-2xl border border-zinc-200/80 bg-white p-6 shadow-[0_1px_3px_rgba(0,0,0,0.03)]">
            <div>
              <div className="mb-4 inline-flex h-9 w-9 items-center justify-center rounded-xl border border-zinc-200/80 bg-zinc-50 text-zinc-900">
                <Palette className="h-4 w-4" />
              </div>
              <h2 className="text-sm font-semibold tracking-tight text-zinc-950">
                Mesh Gradients &amp; Grain
              </h2>
              <p className="mt-1.5 text-xs leading-relaxed text-zinc-500">
                Dial in 3D perspective tilt, separate X/Y padding, 12+ studio mesh presets, and
                subtle film grain.
              </p>
            </div>
            <div className="mt-5 flex items-center gap-2">
              <div className="flex -space-x-1.5">
                <span className="h-5 w-5 rounded-full border border-white bg-linear-to-br from-indigo-500 to-purple-500 shadow-xs" />
                <span className="h-5 w-5 rounded-full border border-white bg-linear-to-br from-amber-400 to-rose-500 shadow-xs" />
                <span className="h-5 w-5 rounded-full border border-white bg-linear-to-br from-emerald-400 to-cyan-500 shadow-xs" />
                <span className="h-5 w-5 rounded-full border border-white bg-linear-to-br from-zinc-800 to-zinc-950 shadow-xs" />
              </div>
              <span className="text-[11px] font-medium text-zinc-500">12+ Studio Presets</span>
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-2xl border border-zinc-200/80 bg-white p-6 shadow-[0_1px_3px_rgba(0,0,0,0.03)]">
            <div>
              <div className="mb-4 inline-flex h-9 w-9 items-center justify-center rounded-xl border border-zinc-200/80 bg-zinc-50 text-zinc-900">
                <ShieldCheck className="h-4 w-4" />
              </div>
              <h2 className="text-sm font-semibold tracking-tight text-zinc-950">
                Private, Instant Export
              </h2>
              <p className="mt-1.5 text-xs leading-relaxed text-zinc-500">
                Screenshot and code editing happen in your browser. Export 2× Retina WebP (~200 KB),
                lossless PNG, or JPEG in one click.
              </p>
            </div>
            <div className="mt-5 flex flex-wrap items-center gap-1.5">
              {['WebP', 'PNG', 'JPEG'].map((fmt) => (
                <span
                  key={fmt}
                  className="rounded-md border border-zinc-200/80 bg-zinc-50 px-2 py-0.5 font-mono text-[11px] font-medium text-zinc-700"
                >
                  {fmt}
                </span>
              ))}
              <span className="ml-auto text-[11px] font-medium text-emerald-600">100% Client-Side</span>
            </div>
          </div>
        </section>

        <StudioControlsPreview />
      </main>

      {/* Structured 3-Column Studio Footer */}
      <footer className="relative z-10 border-t border-[#E4E4E7] bg-[#FAFAFB]">
        <div className="mx-auto grid max-w-6xl gap-8 px-6 py-10 sm:grid-cols-3">
          <div className="space-y-2">
            <span className="text-sm font-semibold tracking-[-0.03em] text-zinc-950">
              kroma<span className="text-zinc-400">.</span>
            </span>
            <p className="max-w-xs text-xs leading-relaxed text-zinc-500">
              Edit screenshots and code, then export them in your browser. No sign-up required.
            </p>
          </div>

          <div className="space-y-2 text-xs">
            <p className="font-semibold text-zinc-950">Studio</p>
            <div className="flex flex-col gap-1.5 text-zinc-500">
              <Link href="/studio" className="w-fit hover:text-zinc-950">
                Open Studio →
              </Link>
              <Link href="/studio?mode=code" className="w-fit hover:text-zinc-950">
                Code Frame Mode
              </Link>
              <Link href="/studio?mode=url" className="w-fit hover:text-zinc-950">
                URL Capture
              </Link>
            </div>
          </div>

          <div className="space-y-2 text-xs">
            <p className="font-semibold text-zinc-950">Specs</p>
            <p className="leading-relaxed text-zinc-500">
              Screenshot editing, code editing, and export are 100%{' '}
              <span className="whitespace-nowrap">client-side</span> · Shiki + HTML5 Canvas · 2×
              Retina WebP, PNG, JPEG
            </p>
          </div>
        </div>

        <section
          aria-label="About Kroma"
          className="border-t border-[#E4E4E7] bg-white/60"
        >
          <div className="mx-auto max-w-6xl px-6 py-8">
            <h2 className="text-sm font-semibold tracking-tight text-zinc-950">
              A browser-based screenshot mockup &amp; code frame studio
            </h2>
            <p className="mt-2 max-w-3xl text-sm leading-relaxed text-zinc-600">
              Kroma helps developers, designers, and indie makers frame code
              snippets with Shiki syntax highlighting and polish product
              screenshots inside browser, terminal, laptop, and phone mockups.
              Add mesh gradients, subtle film grain, and 3D perspective tilt,
              then export crisp 2× Retina WebP, PNG, or JPEG images directly in
              your browser—100% client-side with zero uploads and no sign-up
              required.
            </p>
          </div>
        </section>

        <div className="border-t border-[#E4E4E7]">
          <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-6 text-xs text-zinc-500">
            <p>
              Built by{' '}
              <a
                href="https://imrishav.in"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-zinc-950 underline-offset-4 hover:underline"
              >
                Rishav Dhiman
              </a>
            </p>
            <div className="flex items-center gap-4">
              <a
                href="https://github.com/rishav-dhiman/kroma"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-zinc-950 hover:text-zinc-700"
              >
                GitHub
              </a>
              <a
                href="https://imrishav.in"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-zinc-950 hover:text-zinc-700"
              >
                Portfolio
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
