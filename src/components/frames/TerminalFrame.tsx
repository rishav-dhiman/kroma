'use client';

import React from 'react';
import { Terminal } from 'lucide-react';
import { FrameContent, FrameContentProps, getShadowStyle } from '@/components/canvas/FrameContent';

export function TerminalFrame(props: FrameContentProps) {
  const { state } = props;
  const { frame } = state;
  const isDark = frame.chromeTheme === 'dark';

  return (
    <div
      className="relative flex h-full w-full flex-col overflow-hidden"
      style={{
        borderRadius: `${frame.cornerRadius}px`,
        background: isDark ? '#14151a' : '#f8fafc',
        boxShadow: getShadowStyle(frame.shadowStrength),
      }}
    >
      <div
        className="flex h-10 shrink-0 items-center justify-between px-4"
        style={{
          background: isDark ? '#1e2028' : '#e9ecef',
          borderBottom: `1px solid ${isDark ? '#2c2f3a' : '#d1d5db'}`,
        }}
      >
        <div className="flex items-center gap-1.75">
          {frame.showTrafficLights && (
            <>
              <span className="h-2.75 w-2.75 rounded-full bg-[#ff5f57]" />
              <span className="h-2.75 w-2.75 rounded-full bg-[#febc2e]" />
              <span className="h-2.75 w-2.75 rounded-full bg-[#28c840]" />
            </>
          )}
        </div>

        <div
          className="flex items-center gap-1.5 text-xs font-medium"
          style={{ color: isDark ? '#9ca3af' : '#4b5563' }}
        >
          <Terminal className="h-3.5 w-3.5 opacity-75" />
          <span>{frame.terminalTitle || 'zsh — ~/project'}</span>
        </div>

        <div className="w-10" />
      </div>

      <div className="relative flex-1 overflow-hidden">
        <FrameContent {...props} />
      </div>
    </div>
  );
}
