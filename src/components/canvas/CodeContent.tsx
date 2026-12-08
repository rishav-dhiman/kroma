'use client';

import React, { useEffect, useState } from 'react';
import { codeToHtml } from 'shiki';
import { CodeConfig } from '@/types/frame';

interface CodeContentProps {
  config: CodeConfig;
  compact?: boolean;
}

export function CodeContent({ config, compact = false }: CodeContentProps) {
  const [html, setHtml] = useState<string>('');

  useEffect(() => {
    let cancelled = false;
    codeToHtml(config.code || ' ', {
      lang: config.language || 'typescript',
      theme: config.theme || 'tokyo-night',
    })
      .then((rendered) => {
        if (!cancelled) setHtml(rendered);
      })
      .catch(() => {
        if (!cancelled) setHtml('');
      });
    return () => {
      cancelled = true;
    };
  }, [config.code, config.language, config.theme]);

  const isLight =
    config.theme === 'github-light' ||
    config.theme === 'catppuccin-latte' ||
    config.theme === 'light-plus';

  const padClass = compact ? 'px-3.5 pt-10 pb-6' : 'p-6';

  if (!html) {
    return (
      <pre
        className={`h-full w-full overflow-auto ${padClass} font-mono leading-relaxed whitespace-pre-wrap wrap-break-word ${
          isLight ? 'bg-white text-zinc-900' : 'bg-[#1a1b26] text-zinc-100'
        }`}
        style={{ fontSize: `${config.fontSize}px` }}
      >
        <code>{config.code}</code>
      </pre>
    );
  }

  return (
    <div
      className={`shiki-wrapper h-full w-full overflow-auto ${padClass} font-mono leading-relaxed ${
        config.showLineNumbers ? 'show-line-numbers' : ''
      } ${isLight ? 'bg-white' : 'bg-[#1a1b26]'}`}
      style={{ fontSize: `${config.fontSize}px` }}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
