'use client';

import React from 'react';
import {
  FrameContent,
  FrameContentProps,
  FrameSignature,
  getShadowStyle,
} from '@/components/canvas/FrameContent';

export function DeviceMockupFrame(props: FrameContentProps) {
  const { state } = props;
  const { frame } = state;
  const isPhone = frame.style === 'device-phone';

  if (isPhone) {
    return (
      <div className="flex h-full w-full items-center justify-center">
        <div
          className="relative flex h-full max-h-full aspect-9/19.5 flex-col overflow-hidden border-4 border-zinc-900 bg-black ring-1 ring-zinc-700/60"
          style={{
            borderRadius: `${Math.max(32, frame.cornerRadius * 2)}px`,
            boxShadow: getShadowStyle(frame.shadowStrength),
          }}
        >
          {/* Dynamic Island */}
          <div className="pointer-events-none absolute top-2 left-1/2 z-10 h-3.5 w-14 -translate-x-1/2 rounded-full bg-black ring-1 ring-white/10" />
          <div className="relative flex-1 overflow-hidden">
            <FrameContent {...props} />
          </div>
          {/* Home indicator */}
          <div className="pointer-events-none absolute bottom-1.5 left-1/2 z-10 h-0.75 w-16 -translate-x-1/2 rounded-full bg-white/45" />
        </div>
      </div>
    );
  }

  // Laptop mockup
  const isDark = frame.chromeTheme === 'dark';

  return (
    <div className="flex h-full w-full flex-col items-center justify-center">
      <div
        className="relative flex w-[92%] flex-1 flex-col overflow-hidden rounded-t-[18px] border-10 border-b-14 border-zinc-900 bg-black"
        style={{
          boxShadow: getShadowStyle(frame.shadowStrength),
        }}
      >
        {/* Webcam dot */}
        <div className="pointer-events-none absolute -top-1.5 left-1/2 z-10 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-zinc-700" />
        <div className="relative flex flex-1 flex-col overflow-hidden rounded-md">
          {frame.showLaptopBrowserHeader && (
            <div
              className="flex h-8 shrink-0 items-center gap-2.5 px-3"
              style={{
                background: isDark ? '#1e2028' : '#f1f3f5',
                borderBottom: `1px solid ${isDark ? '#2c2f3a' : '#d1d5db'}`,
              }}
            >
              {frame.showTrafficLights && (
                <div className="flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
                </div>
              )}
              <div
                className="mx-auto flex h-5 w-1/2 max-w-65 items-center justify-center rounded px-2 text-[10px]"
                style={{
                  background: isDark ? '#14151a' : '#ffffff',
                  color: isDark ? '#9ca3af' : '#4b5563',
                }}
              >
                <span className="truncate">{frame.url || 'myapp.example.com'}</span>
              </div>
              <div className="w-10" />
            </div>
          )}
          <div className="relative flex-1 overflow-hidden">
            <FrameContent {...props} />
            <FrameSignature state={state} />
          </div>
        </div>
      </div>
      {/* Laptop base */}
      <div className="relative h-3.5 w-full rounded-b-xl bg-linear-to-b from-zinc-300 to-zinc-500 shadow-lg">
        <div className="mx-auto h-1 w-20 rounded-b-md bg-zinc-400" />
      </div>
    </div>
  );
}
