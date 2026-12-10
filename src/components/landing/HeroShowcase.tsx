'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { ChevronDown, Upload } from 'lucide-react';
import { FrameStyle, StudioState } from '@/types/frame';
import { BACKGROUND_PRESETS, INITIAL_STUDIO_STATE } from '@/lib/presets';
import { BackgroundLayer, buildMeshBackgroundCss } from '@/components/canvas/BackgroundLayer';
import { BrowserFrame } from '@/components/frames/BrowserFrame';
import { TerminalFrame } from '@/components/frames/TerminalFrame';
import { DeviceMockupFrame } from '@/components/frames/DeviceMockupFrame';

const DEMO_FRAMES: Array<{ id: FrameStyle; label: string }> = [
  { id: 'browser', label: 'Browser' },
  { id: 'terminal', label: 'Terminal' },
  { id: 'device-laptop', label: 'Laptop' },
  { id: 'device-phone', label: 'Phone' },
];

export function HeroShowcase() {
  const router = useRouter();
  const fileRef = useRef<HTMLInputElement>(null);
  const [frameStyle, setFrameStyle] = useState<FrameStyle>('browser');
  const [presetIdx, setPresetIdx] = useState(0);
  const [dragging, setDragging] = useState(false);

  const preset = BACKGROUND_PRESETS[presetIdx] ?? BACKGROUND_PRESETS[0];

  const previewState: StudioState = {
    ...INITIAL_STUDIO_STATE,
    inputMode: 'code',
    frame: {
      ...INITIAL_STUDIO_STATE.frame,
      style: frameStyle,
      padding: 28,
      paddingX: 32,
      paddingY: 32,
      cornerRadius: 14,
      tabTitle: 'kroma.studio — Live Preview',
      url: 'kroma.studio',
    },
    code: {
      ...INITIAL_STUDIO_STATE.code,
      fontSize: frameStyle === 'device-phone' ? 10 : 12,
    },
    background: {
      presetId: preset.id,
      ...preset.config,
    },
  };

  const handleFile = useCallback(
    (file: File) => {
      if (!file.type.startsWith('image/')) return;
      const reader = new FileReader();
      reader.onload = () => {
        if (typeof reader.result === 'string') {
          try {
            sessionStorage.setItem('kroma-pending-image', reader.result);
          } catch {
            // ignore storage quota errors
          }
          router.push('/studio');
        }
      };
      reader.readAsDataURL(file);
    },
    [router]
  );

  useEffect(() => {
    const onPaste = (e: ClipboardEvent) => {
      const items = e.clipboardData?.items;
      if (!items) return;
      for (const item of items) {
        if (item.type.startsWith('image/')) {
          const file = item.getAsFile();
          if (file) {
            handleFile(file);
            break;
          }
        }
      }
    };
    window.addEventListener('paste', onPaste);
    return () => window.removeEventListener('paste', onPaste);
  }, [handleFile]);

  const renderDemoFrame = () => {
    switch (frameStyle) {
      case 'terminal':
        return <TerminalFrame state={previewState} />;
      case 'device-laptop':
      case 'device-phone':
        return <DeviceMockupFrame state={previewState} />;
      case 'browser':
      default:
        return <BrowserFrame state={previewState} />;
    }
  };

  return (
    <div
      className="space-y-4"
      onDragOver={(e) => {
        e.preventDefault();
        setDragging(true);
      }}
      onDragLeave={() => setDragging(false)}
      onDrop={(e) => {
        e.preventDefault();
        setDragging(false);
        const file = e.dataTransfer.files?.[0];
        if (file) handleFile(file);
      }}
    >
      <input
        ref={fileRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={(e) => {
          const file = e.target.files?.[0];
          if (file) handleFile(file);
        }}
      />

      {/* Live Framed Preview */}
      <div
        className={`relative aspect-16/10 w-full overflow-hidden rounded-3xl border transition ${
          dragging
            ? 'border-zinc-950 ring-2 ring-zinc-950/20'
            : 'border-zinc-200/80 shadow-[0_20px_60px_rgba(0,0,0,0.08)]'
        }`}
        style={{ padding: 'clamp(12px, 3vw, 26px) clamp(12px, 6vw, 36px)' }}
      >
        <BackgroundLayer config={previewState.background} />
        <div className="relative z-10 h-full w-full">{renderDemoFrame()}</div>

        {dragging && (
          <div className="absolute inset-0 z-20 flex flex-col items-center justify-center gap-2 bg-white/85 backdrop-blur-sm">
            <Upload className="h-6 w-6 text-zinc-950" />
            <span className="text-xs font-semibold text-zinc-950">
              Drop screenshot to open in Studio
            </span>
          </div>
        )}
      </div>

      {/* Live Interactive Controls Bar */}
      <div className="flex flex-col items-stretch gap-2 rounded-2xl border border-zinc-200/80 bg-white px-2.5 py-2.5 shadow-[0_2px_10px_rgba(0,0,0,0.03)] min-[1100px]:flex-row min-[1100px]:items-center min-[1100px]:justify-between min-[1100px]:gap-3 min-[1100px]:px-3.5 min-[1100px]:py-2">
        <div className="hidden w-full items-center gap-0.5 min-[1100px]:w-auto min-[1100px]:gap-1 md:flex">
          {DEMO_FRAMES.map((opt) => (
            <button
              key={opt.id}
              type="button"
              onClick={() => setFrameStyle(opt.id)}
              className={`min-w-0 flex-1 rounded-full px-1.5 py-1 text-[11px] font-medium transition min-[1100px]:flex-none min-[1100px]:px-3 min-[1100px]:text-xs ${
                frameStyle === opt.id
                  ? 'bg-zinc-100 text-zinc-950'
                  : 'text-zinc-500 hover:text-zinc-900'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>

        <label className="relative flex min-w-0 items-center md:hidden">
          <span className="sr-only">Frame style</span>
          <select
            aria-label="Frame style"
            value={frameStyle}
            onChange={(e) => {
              const selected = DEMO_FRAMES.find((option) => option.id === e.target.value);
              if (selected) setFrameStyle(selected.id);
            }}
            className="h-9 w-full appearance-none rounded-full border border-zinc-200 bg-zinc-50 px-3 pr-8 text-xs font-medium text-zinc-800 outline-none focus:border-zinc-400"
          >
            {DEMO_FRAMES.map((option) => (
              <option key={option.id} value={option.id}>
                {option.label}
              </option>
            ))}
          </select>
          <ChevronDown className="pointer-events-none absolute right-3 h-3.5 w-3.5 text-zinc-500" />
        </label>

        <div className="flex w-full items-center justify-between gap-2 min-[1100px]:w-auto min-[1100px]:justify-start">
          <div className="flex items-center gap-1 min-[1100px]:gap-1.5">
            {BACKGROUND_PRESETS.slice(0, 5).map((p, idx) => (
              <button
                key={p.id}
                type="button"
                onClick={() => setPresetIdx(idx)}
                title={p.name}
                className={`h-[18px] w-[18px] rounded-full border transition min-[1100px]:h-5 min-[1100px]:w-5 ${
                  presetIdx === idx
                    ? 'scale-110 border-zinc-950 ring-2 ring-zinc-950/15'
                    : 'border-zinc-200 hover:scale-105'
                }`}
                style={{
                  background: buildMeshBackgroundCss({ presetId: p.id, ...p.config }),
                }}
              />
            ))}
          </div>

          <span className="h-4 w-px shrink-0 bg-zinc-200" />

          <button
            type="button"
            onClick={() => fileRef.current?.click()}
            className="inline-flex shrink-0 items-center gap-1 rounded-full bg-zinc-100 px-2.5 py-1 text-[11px] font-medium text-zinc-800 transition hover:bg-zinc-200/70 min-[1100px]:gap-1.5 min-[1100px]:px-3 min-[1100px]:text-xs"
          >
            <Upload className="h-3 w-3" /> Drop / Upload
          </button>
        </div>
      </div>
    </div>
  );
}
