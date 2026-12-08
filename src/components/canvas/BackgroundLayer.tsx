'use client';

import React from 'react';
import { MeshBackgroundConfig } from '@/types/frame';

interface BackgroundLayerProps {
  config: MeshBackgroundConfig;
}

export function buildMeshBackgroundCss(config: MeshBackgroundConfig): string {
  const radials = config.nodes.map(
    (node) =>
      `radial-gradient(circle at ${node.x}% ${node.y}%, ${node.color} 0%, transparent ${node.size}%)`
  );
  const linear = `linear-gradient(${config.baseAngle}deg, ${config.baseFrom}, ${config.baseTo} 72%)`;
  return [...radials, linear].join(', ');
}

const GRAIN_SVG_URI = `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`;

export function BackgroundLayer({ config }: BackgroundLayerProps) {
  const background = buildMeshBackgroundCss(config);
  const grainOpacity = (config.grain ?? 8) / 100;

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      <div
        className="absolute inset-[-18%] scale-[1.04]"
        style={{
          background,
          filter: `blur(${config.blur}px) saturate(${config.saturation})`,
        }}
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(80% 70% at 50% 45%, transparent 30%, rgb(0 0 0 / 0.22) 100%), linear-gradient(180deg, rgb(255 255 255 / 0.04), transparent 30%)',
        }}
      />
      {grainOpacity > 0 && (
        <div
          className="absolute inset-0 mix-blend-overlay"
          style={{
            backgroundImage: GRAIN_SVG_URI,
            opacity: grainOpacity,
          }}
        />
      )}
    </div>
  );
}
