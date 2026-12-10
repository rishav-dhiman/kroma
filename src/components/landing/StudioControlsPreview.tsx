'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  Box,
  ChevronDown,
  CircleDot,
  FileSignature,
  Minus,
  Plus,
  Sun,
  Type,
} from 'lucide-react';

const FRAME_STYLES = ['Browser', 'Terminal', 'Laptop', 'Phone'] as const;
const RATIOS = ['16:9', '4:3', '1:1', '9:16'] as const;
const FORMATS = ['WebP', 'PNG', 'JPEG'] as const;
const MESH_PRESETS = [
  'from-rose-400 via-fuchsia-500 to-indigo-500',
  'from-amber-300 via-orange-400 to-rose-500',
  'from-emerald-400 via-teal-500 to-cyan-500',
  'from-sky-400 via-blue-500 to-indigo-600',
  'from-violet-400 via-purple-500 to-fuchsia-500',
  'from-zinc-700 via-zinc-800 to-zinc-950',
  'from-pink-300 via-rose-300 to-amber-200',
  'from-lime-300 via-emerald-400 to-teal-500',
];

export function StudioControlsPreview() {
  const [frameIdx, setFrameIdx] = useState(0);
  const [lightOn, setLightOn] = useState(true);
  const [tiltOn, setTiltOn] = useState(false);
  const [padX, setPadX] = useState(62);
  const [padY, setPadY] = useState(34);
  const [radius, setRadius] = useState(16);
  const [activeTab, setActiveTab] = useState<'dots' | 'header' | 'sign'>('dots');

  const [ratio, setRatio] = useState<(typeof RATIOS)[number]>('16:9');
  const [meshIdx, setMeshIdx] = useState(0);
  const [grain, setGrain] = useState(18);

  const [format, setFormat] = useState<(typeof FORMATS)[number]>('WebP');
  const [scale, setScale] = useState<'1×' | '2×'>('2×');

  const estimatedSize =
    format === 'WebP'
      ? scale === '2×'
        ? '~200 KB'
        : '~95 KB'
      : format === 'PNG'
        ? scale === '2×'
          ? '~1.4 MB'
          : '~520 KB'
        : scale === '2×'
          ? '~310 KB'
          : '~140 KB';

  return (
    <section id="studio" className="mt-14 scroll-mt-16">
      <div className="rounded-2xl border border-[#E4E4E7] bg-white p-6 shadow-[0_1px_4px_rgba(0,0,0,0.04)] sm:p-8">
        <div className="mb-7 max-w-xl space-y-2">
          <span className="inline-flex items-center rounded-full border border-[#E4E4E7] bg-[#FAFAFB] px-3 py-1 text-[11px] font-medium text-zinc-600">
            Inside the Studio
          </span>
          <h2 className="text-2xl font-semibold tracking-[-0.03em] text-zinc-950">
            Precision controls, zero clutter.
          </h2>
          <p className="text-sm leading-relaxed text-zinc-500">
            Every dial you need: frame style, 3D tilt, mesh gradients, aspect ratio, and 2× Retina
            export, organized in one architectural workspace.
          </p>
        </div>

        <div className="grid gap-5 lg:grid-cols-3">
          {/* Panel 1: Frame Studio */}
          <div className="mx-auto flex w-full max-w-105 flex-col justify-between rounded-2xl border border-[#E4E4E7] bg-[#FAFAFB] p-5 shadow-[0_1px_3px_rgba(0,0,0,0.03)] lg:max-w-none">
            <p className="mb-3.5 text-xs font-semibold text-zinc-950">Frame Studio</p>

            <div className="grid grid-cols-12 gap-3">
              <div className="col-span-6 flex flex-col justify-between rounded-2xl border border-[#E4E4E7] bg-white p-3.5 shadow-[0_1px_2px_rgba(0,0,0,0.03)]">
                <div className="mx-auto my-2 flex h-12 w-16 flex-col overflow-hidden rounded-lg border border-zinc-200 bg-zinc-50 p-1.5 shadow-2xs transition-transform duration-200">
                  <div className="flex items-center gap-1">
                    <span className="h-1.5 w-1.5 rounded-full bg-rose-400" />
                    <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  </div>
                  <div className="mt-1.5 flex-1 rounded bg-zinc-200/80" />
                </div>
                <div className="space-y-1.5">
                  <span className="block text-[11px] text-zinc-500">Frame Style</span>
                  <button
                    type="button"
                    onClick={() => setFrameIdx((i) => (i + 1) % FRAME_STYLES.length)}
                    className="flex w-full items-center justify-between rounded-xl border border-[#E4E4E7] bg-white px-2.5 py-1.5 text-xs font-medium text-zinc-900 transition hover:border-zinc-300 active:scale-[0.98]"
                  >
                    <span>{FRAME_STYLES[frameIdx]}</span>
                    <ChevronDown className="h-3.5 w-3.5 text-zinc-400" />
                  </button>
                </div>
              </div>

              <div className="col-span-6 flex flex-col justify-between gap-3">
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setLightOn((v) => !v)}
                    className="flex flex-col items-center gap-1 active:scale-95"
                  >
                    <div
                      className={`flex h-11 w-11 items-center justify-center rounded-full border transition ${
                        lightOn
                          ? 'border-zinc-950 bg-zinc-950 text-white shadow-sm'
                          : 'border-[#E4E4E7] bg-white text-zinc-700 hover:border-zinc-300'
                      }`}
                    >
                      <Sun className="h-4 w-4" />
                    </div>
                    <span className="text-[11px] font-medium text-zinc-600">Light</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setTiltOn((v) => !v)}
                    className="flex flex-col items-center gap-1 active:scale-95"
                  >
                    <div
                      className={`flex h-11 w-11 items-center justify-center rounded-full border transition ${
                        tiltOn
                          ? 'border-zinc-950 bg-zinc-950 text-white shadow-sm'
                          : 'border-[#E4E4E7] bg-white text-zinc-700 hover:border-zinc-300'
                      }`}
                    >
                      <Box className="h-4 w-4" />
                    </div>
                    <span className="text-[11px] font-medium text-zinc-600">3D Tilt</span>
                  </button>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="flex flex-col items-center justify-between rounded-2xl border border-[#E4E4E7] bg-white py-2 shadow-[0_1px_2px_rgba(0,0,0,0.03)]">
                    <button
                      type="button"
                      aria-label="Increase padding"
                      onClick={() => {
                        setPadX((v) => Math.min(96, v + 4));
                        setPadY((v) => Math.min(80, v + 2));
                      }}
                      className="rounded p-0.5 text-zinc-400 transition hover:text-zinc-900 active:scale-90"
                    >
                      <Plus className="h-3.5 w-3.5" />
                    </button>
                    <div className="my-0.5 text-center">
                      <div className="font-mono text-xs font-semibold text-zinc-950">
                        {padX}/{padY}
                      </div>
                      <div className="text-[10px] text-zinc-400">Pad X/Y</div>
                    </div>
                    <button
                      type="button"
                      aria-label="Decrease padding"
                      onClick={() => {
                        setPadX((v) => Math.max(16, v - 4));
                        setPadY((v) => Math.max(12, v - 2));
                      }}
                      className="rounded p-0.5 text-zinc-400 transition hover:text-zinc-900 active:scale-90"
                    >
                      <Minus className="h-3.5 w-3.5" />
                    </button>
                  </div>

                  <div className="flex flex-col items-center justify-between rounded-2xl border border-[#E4E4E7] bg-white py-2 shadow-[0_1px_2px_rgba(0,0,0,0.03)]">
                    <button
                      type="button"
                      aria-label="Increase radius"
                      onClick={() => setRadius((v) => Math.min(32, v + 2))}
                      className="rounded p-0.5 text-zinc-400 transition hover:text-zinc-900 active:scale-90"
                    >
                      <Plus className="h-3.5 w-3.5" />
                    </button>
                    <div className="my-0.5 text-center">
                      <div className="font-mono text-xs font-semibold text-zinc-950">{radius}</div>
                      <div className="text-[10px] text-zinc-400">Radius</div>
                    </div>
                    <button
                      type="button"
                      aria-label="Decrease radius"
                      onClick={() => setRadius((v) => Math.max(0, v - 2))}
                      className="rounded p-0.5 text-zinc-400 transition hover:text-zinc-900 active:scale-90"
                    >
                      <Minus className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-3 grid grid-cols-3 rounded-2xl border border-[#E4E4E7] bg-white p-1 shadow-[0_1px_2px_rgba(0,0,0,0.03)]">
              {(
                [
                  { id: 'dots', label: 'Dots', icon: CircleDot },
                  { id: 'header', label: 'Header', icon: Type },
                  { id: 'sign', label: 'Sign', icon: FileSignature },
                ] as const
              ).map(({ id, label, icon: Icon }) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setActiveTab(id)}
                  className={`flex flex-col items-center gap-0.5 rounded-xl py-2 transition active:scale-[0.97] ${
                    activeTab === id
                      ? 'bg-zinc-100 text-zinc-950'
                      : 'text-zinc-500 hover:text-zinc-900'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  <span className="text-[11px] font-medium">{label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Panel 2: Canvas & Mesh */}
          <div className="mx-auto flex w-full max-w-105 flex-col justify-between rounded-2xl border border-[#E4E4E7] bg-[#FAFAFB] p-5 shadow-[0_1px_3px_rgba(0,0,0,0.03)] lg:max-w-none">
            <p className="mb-3.5 text-xs font-semibold text-zinc-950">Canvas &amp; Mesh</p>

            <div className="space-y-3">
              <div className="rounded-2xl border border-[#E4E4E7] bg-white p-3.5 shadow-[0_1px_2px_rgba(0,0,0,0.03)]">
                <div className="mb-2 flex items-center justify-between text-[11px] text-zinc-500">
                  <span>Aspect Ratio</span>
                  <span className="font-mono text-zinc-700">{ratio}</span>
                </div>
                <div className="grid grid-cols-4 gap-1.5">
                  {RATIOS.map((r) => (
                    <button
                      key={r}
                      type="button"
                      onClick={() => setRatio(r)}
                      className={`rounded-lg py-1.5 text-center text-[11px] font-medium transition active:scale-95 ${
                        ratio === r
                          ? 'bg-zinc-950 text-white'
                          : 'border border-[#E4E4E7] bg-[#FAFAFB] text-zinc-600 hover:border-zinc-300'
                      }`}
                    >
                      {r}
                    </button>
                  ))}
                </div>
              </div>

              <div className="rounded-2xl border border-[#E4E4E7] bg-white p-3.5 shadow-[0_1px_2px_rgba(0,0,0,0.03)]">
                <div className="mb-2 flex items-center justify-between text-[11px] text-zinc-500">
                  <span>Mesh Presets</span>
                  <span className="text-zinc-400">12+</span>
                </div>
                <div className="grid grid-cols-4 gap-2">
                  {MESH_PRESETS.map((grad, idx) => (
                    <button
                      key={grad}
                      type="button"
                      aria-label={`Select mesh preset ${idx + 1}`}
                      onClick={() => setMeshIdx(idx)}
                      className={`h-7 rounded-lg bg-linear-to-br ${grad} transition active:scale-95 ${
                        meshIdx === idx ? 'ring-2 ring-zinc-950 ring-offset-1' : 'hover:opacity-90'
                      }`}
                    />
                  ))}
                </div>
              </div>

              <div className="rounded-2xl border border-[#E4E4E7] bg-white p-3.5 shadow-[0_1px_2px_rgba(0,0,0,0.03)]">
                <div className="mb-2 flex items-center justify-between text-[11px] text-zinc-500">
                  <span>Film Grain</span>
                  <span className="font-mono text-zinc-700">{grain}%</span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={40}
                  value={grain}
                  onChange={(e) => setGrain(Number(e.target.value))}
                  aria-label="Film grain intensity"
                  className="h-1.5 w-full cursor-pointer appearance-none rounded-full bg-zinc-200 accent-zinc-950"
                />
              </div>
            </div>
          </div>

          {/* Panel 3: Export & Share */}
          <div className="mx-auto flex w-full max-w-105 flex-col justify-between rounded-2xl border border-[#E4E4E7] bg-[#FAFAFB] p-5 shadow-[0_1px_3px_rgba(0,0,0,0.03)] lg:max-w-none">
            <p className="mb-3.5 text-xs font-semibold text-zinc-950">Export &amp; Share</p>

            <div className="space-y-3">
              <div className="rounded-2xl border border-[#E4E4E7] bg-white p-3.5 shadow-[0_1px_2px_rgba(0,0,0,0.03)]">
                <span className="mb-2 block text-[11px] text-zinc-500">Format</span>
                <div className="grid grid-cols-3 gap-1.5">
                  {FORMATS.map((fmt) => (
                    <button
                      key={fmt}
                      type="button"
                      onClick={() => setFormat(fmt)}
                      className={`rounded-lg py-1.5 text-center font-mono text-[11px] font-medium transition active:scale-95 ${
                        format === fmt
                          ? 'bg-zinc-950 text-white'
                          : 'border border-[#E4E4E7] bg-[#FAFAFB] text-zinc-600 hover:border-zinc-300'
                      }`}
                    >
                      {fmt}
                    </button>
                  ))}
                </div>
              </div>

              <div className="rounded-2xl border border-[#E4E4E7] bg-white p-3.5 shadow-[0_1px_2px_rgba(0,0,0,0.03)]">
                <span className="mb-2 block text-[11px] text-zinc-500">Resolution</span>
                <div className="grid grid-cols-2 gap-1.5">
                  {(
                    [
                      { id: '1×', label: '1× Standard' },
                      { id: '2×', label: '2× Retina' },
                    ] as const
                  ).map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setScale(item.id)}
                      className={`rounded-lg py-1.5 text-center text-[11px] font-medium transition active:scale-95 ${
                        scale === item.id
                          ? 'bg-zinc-950 text-white'
                          : 'border border-[#E4E4E7] bg-[#FAFAFB] text-zinc-600 hover:border-zinc-300'
                      }`}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="rounded-2xl border border-[#E4E4E7] bg-white p-3.5 shadow-[0_1px_2px_rgba(0,0,0,0.03)]">
                <div className="flex items-center justify-between text-[11px]">
                  <span className="text-zinc-500">Estimated Size</span>
                  <span className="font-mono font-medium text-emerald-600">{estimatedSize}</span>
                </div>
                <Link
                  href="/studio"
                  className="mt-2.5 flex items-center justify-between rounded-xl bg-zinc-950 px-3 py-2 text-xs font-semibold text-white transition hover:bg-zinc-800 active:scale-[0.98]"
                >
                  <span>
                    Export {scale} {format}
                  </span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
