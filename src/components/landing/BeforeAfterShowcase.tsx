'use client';

import React, { useRef, useState } from 'react';
import { MoveHorizontal } from 'lucide-react';

export function BeforeAfterShowcase() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [split, setSplit] = useState(50);
  const [dragging, setDragging] = useState(false);

  const updateFromClientX = (clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setSplit(Math.max(12, Math.min(88, Math.round(pct))));
  };

  return (
    <section id="before-after" className="mt-20 scroll-mt-16 border-t border-[#E4E4E7] pt-14">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs font-medium uppercase tracking-widest text-zinc-400">
            Before &amp; After
          </p>
          <h2 className="mt-1 text-2xl font-semibold tracking-[-0.03em] text-zinc-950">
            From raw capture to studio-ready.
          </h2>
        </div>
        <p className="text-xs text-zinc-500">Drag the handle to compare</p>
      </div>

      <div
        ref={containerRef}
        onPointerDown={(e) => {
          setDragging(true);
          updateFromClientX(e.clientX);
          (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
        }}
        onPointerMove={(e) => {
          if (dragging) updateFromClientX(e.clientX);
        }}
        onPointerUp={() => setDragging(false)}
        onPointerCancel={() => setDragging(false)}
        className={`relative h-75 w-full select-none overflow-hidden rounded-2xl border border-[#E4E4E7] bg-white shadow-[0_1px_4px_rgba(0,0,0,0.04)] sm:h-85 ${
          dragging ? 'cursor-ew-resize' : 'cursor-default'
        }`}
      >
        {/* AFTER: Kroma-framed Code Window */}
        <div
          className="absolute inset-0 flex items-center justify-center p-6 sm:p-10"
          style={{
            background:
              'radial-gradient(circle at 20% 20%, #fb7185 0%, transparent 45%), radial-gradient(circle at 80% 30%, #818cf8 0%, transparent 50%), radial-gradient(circle at 50% 85%, #38bdf8 0%, transparent 55%), #18181b',
          }}
        >
          <div className="w-full max-w-lg overflow-hidden rounded-xl border border-white/15 bg-[#09090B]/95 shadow-[0_24px_60px_rgba(0,0,0,0.45)]">
            <div className="flex items-center justify-between border-b border-white/10 bg-white/3 px-4 py-2.5">
              <div className="flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
              </div>
              <span className="font-mono text-[11px] text-zinc-400">export.ts</span>
              <span className="w-10" />
            </div>
            <pre className="overflow-hidden p-5 font-mono text-xs leading-relaxed text-zinc-200 sm:text-[13px]">
              <code>
                <span className="text-indigo-400">export async function</span>{' '}
                <span className="text-sky-300">renderFrame</span>(el: HTMLElement) {'{\n'}
                {'  '}
                <span className="text-indigo-400">const</span> {'{ toPng }'} ={' '}
                <span className="text-indigo-400">await import</span>(
                <span className="text-emerald-300">&apos;html-to-image&apos;</span>);{'\n'}
                {'  '}
                <span className="text-indigo-400">return</span> toPng(el, {'{ pixelRatio: '}
                <span className="text-amber-300">2</span>
                {' }'});{'\n'}
                {'}'}
              </code>
            </pre>
          </div>
          <span className="absolute right-4 bottom-4 rounded-full bg-black/50 px-2.5 py-1 text-[10px] font-medium text-white backdrop-blur-sm">
            After · Kroma Frame
          </span>
        </div>

        {/* BEFORE: Raw Unstyled Code */}
        <div
          className="absolute inset-0 flex items-center justify-center bg-[#F4F4F5] p-6 sm:p-10"
          style={{ clipPath: `inset(0 ${100 - split}% 0 0)` }}
        >
          <div className="w-full max-w-lg border border-zinc-300 bg-white p-5">
            <pre className="overflow-hidden font-mono text-xs leading-relaxed text-zinc-800 sm:text-[13px]">
              <code>
                {`export async function renderFrame(el: HTMLElement) {
  const { toPng } = await import('html-to-image');
  return toPng(el, { pixelRatio: 2 });
}`}
              </code>
            </pre>
          </div>
          <span className="absolute left-4 bottom-4 rounded-full bg-zinc-900/10 px-2.5 py-1 text-[10px] font-medium text-zinc-700">
            Before · Raw Capture
          </span>
        </div>

        {/* Slider Handle */}
        <div
          className="absolute top-0 bottom-0 z-20 w-0.5 cursor-ew-resize bg-white shadow-[0_0_12px_rgba(0,0,0,0.35)]"
          style={{ left: `${split}%` }}
        >
          <div className="absolute top-1/2 left-1/2 flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 cursor-ew-resize items-center justify-center rounded-full border border-zinc-200 bg-white text-zinc-900 shadow-md">
            <MoveHorizontal className="h-4 w-4" />
          </div>
        </div>
      </div>
    </section>
  );
}
