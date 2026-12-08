'use client';

import React from 'react';
import { FileCode2 } from 'lucide-react';
import { FrameContent, FrameContentProps, getShadowStyle } from '@/components/canvas/FrameContent';

export function CodeEditorFrame(props: FrameContentProps) {
  const { state } = props;
  const { frame, code } = state;
  const isDark = frame.chromeTheme === 'dark';

  return (
    <div
      className="relative flex h-full w-full flex-col overflow-hidden"
      style={{
        borderRadius: `${frame.cornerRadius}px`,
        background: isDark ? '#1a1b26' : '#ffffff',
        boxShadow: getShadowStyle(frame.shadowStrength),
      }}
    >
      <div
        className="flex h-10 shrink-0 items-center justify-between px-4"
        style={{
          background: isDark ? '#16161e' : '#f1f3f5',
          borderBottom: `1px solid ${isDark ? '#272936' : '#dee2e6'}`,
        }}
      >
        <div className="flex items-center gap-3">
          {frame.showTrafficLights && (
            <div className="flex items-center gap-1.75">
              <span className="h-2.75 w-2.75 rounded-full bg-[#ff5f57]" />
              <span className="h-2.75 w-2.75 rounded-full bg-[#febc2e]" />
              <span className="h-2.75 w-2.75 rounded-full bg-[#28c840]" />
            </div>
          )}

          <div
            className="flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium"
            style={{
              background: isDark ? '#1a1b26' : '#ffffff',
              color: isDark ? '#e5e7eb' : '#1f2937',
            }}
          >
            <FileCode2 className="h-3.5 w-3.5 text-indigo-400" />
            <span>{frame.filename || 'index.ts'}</span>
          </div>
        </div>

        <span
          className="rounded px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider"
          style={{
            background: isDark ? '#242634' : '#e5e7eb',
            color: isDark ? '#9ca3af' : '#4b5563',
          }}
        >
          {code.language}
        </span>
      </div>

      <div className="relative flex-1 overflow-hidden">
        <FrameContent {...props} />
      </div>
    </div>
  );
}
