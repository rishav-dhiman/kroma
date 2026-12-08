import React from 'react';
import { FrameStyle } from '@/types/frame';

export function FrameWireframe({ style }: { style: FrameStyle }) {
  if (style === 'device-phone') {
    return (
      <div className="flex h-14 w-8 flex-col items-center justify-between rounded-[9px] border-2 border-[#18181B] bg-[#FAFAFB] p-1 shadow-sm">
        <span className="h-1 w-3.5 rounded-full bg-[#18181B]" />
        <div className="h-5 w-4 rounded bg-[#E4E4E7]" />
        <span className="h-0.5 w-3 rounded-full bg-[#18181B]/40" />
      </div>
    );
  }

  if (style === 'device-laptop') {
    return (
      <div className="flex flex-col items-center">
        <div className="flex h-10 w-16 flex-col overflow-hidden rounded-t-md border-2 border-[#18181B] bg-[#FAFAFB] p-1 shadow-sm">
          <div className="h-full w-full rounded-[2px] bg-[#E4E4E7]" />
        </div>
        <div className="h-1.5 w-20 rounded-b-md bg-[#18181B]" />
      </div>
    );
  }

  if (style === 'card') {
    return (
      <div className="flex h-11 w-16 items-center justify-center rounded-xl border border-[#D4D4D8] bg-[#FAFAFB] p-1.5 shadow-sm">
        <div className="h-full w-full rounded-lg bg-[#E4E4E7]" />
      </div>
    );
  }

  if (style === 'terminal') {
    return (
      <div className="flex h-11 w-16 flex-col overflow-hidden rounded-lg border border-[#18181B] bg-[#18181B] shadow-sm">
        <div className="flex items-center gap-0.5 border-b border-white/10 px-1.5 py-1">
          <span className="h-1 w-1 rounded-full bg-[#FF5F57]" />
          <span className="h-1 w-1 rounded-full bg-[#FEBC2E]" />
          <span className="h-1 w-1 rounded-full bg-[#28C840]" />
        </div>
        <div className="px-1.5 pt-1 font-mono text-[8px] text-[#FAFAFB]/80">&gt;_</div>
      </div>
    );
  }

  if (style === 'code') {
    return (
      <div className="flex h-11 w-16 flex-col overflow-hidden rounded-lg border border-[#D4D4D8] bg-[#1E1E24] shadow-sm">
        <div className="flex items-center gap-1 border-b border-white/10 px-1.5 py-1">
          <span className="h-1 w-1 rounded-full bg-[#FF5F57]" />
          <span className="h-1 w-4 rounded bg-white/20" />
        </div>
        <div className="space-y-1 p-1.5">
          <div className="h-1 w-8 rounded-full bg-amber-400/70" />
          <div className="h-1 w-11 rounded-full bg-white/30" />
          <div className="h-1 w-6 rounded-full bg-sky-400/60" />
        </div>
      </div>
    );
  }

  // Browser default
  return (
    <div className="flex h-11 w-16 flex-col overflow-hidden rounded-lg border border-[#D4D4D8] bg-white shadow-sm">
      <div className="flex items-center gap-0.5 border-b border-[#E4E4E7] bg-[#F4F4F6] px-1.5 py-1">
        <span className="h-1 w-1 rounded-full bg-[#FF5F57]" />
        <span className="h-1 w-1 rounded-full bg-[#FEBC2E]" />
        <span className="h-1 w-1 rounded-full bg-[#28C840]" />
        <span className="ml-1 h-1.5 flex-1 rounded-full bg-white border border-[#E4E4E7]" />
      </div>
      <div className="flex-1 bg-[#FAFAFB] p-1">
        <div className="h-full w-full rounded bg-[#E4E4E7]/80" />
      </div>
    </div>
  );
}
