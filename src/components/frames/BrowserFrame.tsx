'use client';

import React from 'react';
import { FrameContent, FrameContentProps, getShadowStyle } from '@/components/canvas/FrameContent';

export function BrowserFrame(props: FrameContentProps) {
  const { state } = props;
  const { frame } = state;
  const isDark = frame.chromeTheme === 'dark';

  return (
    <div
      className="relative flex h-full w-full flex-col overflow-hidden"
      style={{
        borderRadius: `${frame.cornerRadius}px`,
        background: isDark ? '#18191e' : '#eceef2',
        boxShadow: getShadowStyle(frame.shadowStrength),
      }}
    >
      {/* Chrome */}
      <div
        className="shrink-0"
        style={{
          height: '76px',
          background: isDark
            ? 'linear-gradient(180deg, #25272e 0%, #1d1f25 100%)'
            : 'linear-gradient(180deg, #f6f7f9 0%, #e9ebef 100%)',
          borderBottom: `1px solid ${isDark ? '#2e313a' : '#c8cbd1'}`,
        }}
      >
        {/* Tabs row */}
        <div className="flex h-9.5 items-end gap-1.25 px-3">
          {frame.showTrafficLights && (
            <div className="mr-1.5 flex items-center gap-1.75 self-center">
              <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57] shadow-[inset_0_0_0_0.5px_rgb(0_0_0/0.16)]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e] shadow-[inset_0_0_0_0.5px_rgb(0_0_0/0.16)]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#28c840] shadow-[inset_0_0_0_0.5px_rgb(0_0_0/0.16)]" />
            </div>
          )}

          <div
            className="flex h-7.5 min-w-38.5 max-w-60 items-center gap-1.75 rounded-t-lg px-2.75 text-[11.5px] font-medium whitespace-nowrap"
            style={{
              background: isDark ? '#2e313a' : '#fff',
              color: isDark ? '#e4e6eb' : '#2d3037',
              boxShadow: isDark
                ? '0 -0.5px 0 rgb(255 255 255 / 0.06)'
                : '0 -0.5px 0 rgb(0 0 0 / 0.06), 1px 0 0 rgb(0 0 0 / 0.04), -1px 0 0 rgb(0 0 0 / 0.04)',
            }}
          >
            <span className="h-2.75 w-2.75 shrink-0 rounded-[3px] bg-linear-to-br from-violet-500 to-amber-500 shadow-[inset_0_0_0_0.5px_rgb(0_0_0/0.14)]" />
            <span className="truncate">{frame.tabTitle || 'Untitled Tab'}</span>
            <span className="ml-auto text-[13px] opacity-50">×</span>
          </div>

          <div
            className="flex h-7.5 min-w-30 items-center px-2.75 text-[11.5px] font-medium whitespace-nowrap"
            style={{ color: isDark ? '#8b8f99' : '#62666f' }}
          >
            <span className="truncate">New Tab</span>
          </div>
          <div
            className="flex h-7.5 w-6 items-center justify-center text-[17px]"
            style={{ color: isDark ? '#8b8f99' : '#696d76' }}
          >
            +
          </div>
        </div>

        {/* Toolbar row */}
        <div className="flex h-9.5 items-center gap-2.5 px-3">
          <div
            className="flex items-center gap-3.25 px-0.5 text-[20px] leading-none"
            style={{ color: isDark ? '#8b8f99' : '#62666f' }}
          >
            <span className="-translate-y-px">‹</span>
            <span className="-translate-y-px">›</span>
            <span className="-translate-y-px text-[16px]">⟳</span>
          </div>

          <div
            className="flex h-6.5 flex-1 items-center justify-center gap-1.5 rounded-[7px] px-3 text-[11.5px]"
            style={{
              border: `1px solid ${isDark ? '#363944' : '#d7dae0'}`,
              background: isDark
                ? 'linear-gradient(180deg, #1b1d23, #17191e)'
                : 'linear-gradient(180deg, #fff, #f7f8fa)',
              color: isDark ? '#a8acb6' : '#4d5159',
              boxShadow: '0 0.5px 1px rgb(0 0 0 / 0.04)',
            }}
          >
            <svg width="9" height="10" viewBox="0 0 9 10" fill="none" className="shrink-0 opacity-75">
              <path
                d="M2.5 4.5V3a2 2 0 1 1 4 0v1.5"
                stroke="currentColor"
                strokeWidth="1.2"
                strokeLinecap="round"
              />
              <rect x="1" y="4.5" width="7" height="5" rx="1.5" fill="currentColor" />
            </svg>
            <span className="truncate">{frame.url || 'localhost:3000'}</span>
          </div>

          <div
            className="flex items-center gap-3 px-0.5 text-[15px]"
            style={{ color: isDark ? '#8b8f99' : '#6b6f78' }}
          >
            <span>↗</span>
            <span>⋯</span>
          </div>
        </div>
      </div>

      {/* Viewport */}
      <div className="relative flex-1 overflow-hidden bg-[#0b0b0c]">
        <FrameContent {...props} />
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            boxShadow:
              'inset 0 10px 18px -12px rgb(0 0 0 / 0.55), inset 1px 0 0 rgb(0 0 0 / 0.25), inset -1px 0 0 rgb(0 0 0 / 0.25)',
          }}
        />
      </div>
    </div>
  );
}
