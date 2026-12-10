'use client';

import React from 'react';
import { ImagePlus } from 'lucide-react';
import { StudioState } from '@/types/frame';
import { CodeContent } from './CodeContent';

export interface FrameContentProps {
  state: StudioState;
  onUploadClick?: () => void;
}

export function FrameSignature({ state }: Pick<FrameContentProps, 'state'>) {
  if (!state.watermark.enabled || !state.watermark.text) return null;

  return (
    <div
      className={`pointer-events-none absolute right-2 z-20 rounded-full border border-white/15 bg-black/35 px-2.5 py-0.5 text-[11px] font-medium text-white/80 backdrop-blur-md ${
        state.overlay.enabled && state.overlay.position === 'bottom'
          ? 'top-1.5'
          : 'bottom-1.5'
      }`}
    >
      {state.watermark.text}
    </div>
  );
}

export function FrameContent({ state, onUploadClick }: FrameContentProps) {
  if (state.inputMode === 'code') {
    return (
      <CodeContent
        config={state.code}
        compact={state.frame.style === 'device-phone'}
      />
    );
  }

  if (state.imageUrl) {
    const { scale, posX, posY, brightness, contrast, saturation, rotation, flipX } =
      state.imageEdit;
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={state.imageUrl}
        alt="Framed screenshot"
        className="block h-full w-full"
        style={{
          objectFit: state.imageObjectFit,
          objectPosition: `${posX}% ${posY}%`,
          transformOrigin: `${posX}% ${posY}%`,
          transform: `scale(${scale}) rotate(${rotation}deg) scaleX(${flipX ? -1 : 1})`,
          filter: `brightness(${brightness}%) contrast(${contrast}%) saturate(${saturation}%)`,
        }}
      />
    );
  }

  return (
    <button
      type="button"
      onClick={onUploadClick}
      className="flex h-full w-full flex-col items-center justify-center gap-3 bg-zinc-950/90 text-zinc-400 transition hover:bg-zinc-900/90 hover:text-zinc-200"
    >
      <div className="rounded-2xl border border-zinc-800 bg-zinc-900 p-4">
        <ImagePlus className="h-7 w-7 text-indigo-400" />
      </div>
      <div className="text-center">
        <p className="text-sm font-medium text-zinc-200">Drop a screenshot or press Ctrl+V</p>
        <p className="mt-0.5 text-xs text-zinc-500">PNG, JPG, or WebP</p>
      </div>
    </button>
  );
}

export function getShadowStyle(strength: StudioState['frame']['shadowStrength']): string {
  switch (strength) {
    case 'none':
      return 'none';
    case 'soft':
      return '0 20px 50px -12px rgb(0 0 0 / 0.45), 0 0 0 1px rgb(255 255 255 / 0.16)';
    case 'medium':
      return '0 32px 72px -18px rgb(0 0 0 / 0.65), 0 12px 24px -12px rgb(0 0 0 / 0.45), 0 0 0 1px rgb(255 255 255 / 0.24)';
    case 'dramatic':
    default:
      return '0 50px 100px -24px rgb(0 0 0 / 0.82), 0 18px 36px -20px rgb(0 0 0 / 0.6), 0 0 0 1px rgb(255 255 255 / 0.34), inset 0 1px 0 rgb(255 255 255 / 0.95)';
  }
}
