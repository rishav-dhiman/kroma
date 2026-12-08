'use client';

import React, { useEffect, useState } from 'react';
import { Logo } from '@/components/studio/Logo';

export function LandingReadyGate() {
  const [ready, setReady] = useState(false);
  const [removed, setRemoved] = useState(false);

  useEffect(() => {
    let alive = true;

    const finish = () => {
      if (!alive) return;
      requestAnimationFrame(() => {
        if (!alive) return;
        setReady(true);
        window.dispatchEvent(new Event('kroma:landing-ready'));
        setTimeout(() => {
          if (alive) setRemoved(true);
        }, 320);
      });
    };

    const fonts = (document as unknown as { fonts?: { ready?: Promise<unknown> } }).fonts;
    if (fonts?.ready) {
      fonts.ready.then(finish).catch(finish);
    } else {
      finish();
    }

    return () => {
      alive = false;
    };
  }, []);

  if (removed) return null;

  return (
    <div
      aria-hidden={ready}
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center gap-3 bg-[#FAFAFB] transition-opacity duration-300 ${
        ready ? 'pointer-events-none opacity-0' : 'opacity-100'
      }`}
    >
      <style>{`
        @keyframes kromaSweep {
          0% {
            -webkit-mask-position: 150% 0;
            mask-position: 150% 0;
            opacity: 0.25;
          }
          50% {
            -webkit-mask-position: 50% 0;
            mask-position: 50% 0;
            opacity: 1;
          }
          100% {
            -webkit-mask-position: -50% 0;
            mask-position: -50% 0;
            opacity: 0.25;
          }
        }
        .kroma-wordmark-sweep {
          -webkit-mask-image: linear-gradient(90deg, transparent 0%, #000 35%, #000 65%, transparent 100%);
          mask-image: linear-gradient(90deg, transparent 0%, #000 35%, #000 65%, transparent 100%);
          -webkit-mask-size: 220% 100%;
          mask-size: 220% 100%;
          animation: kromaSweep 1.4s ease-in-out infinite;
        }
      `}</style>
      <div className="flex items-center gap-2.5">
        <Logo className="h-9 w-9 shadow-[0_1px_4px_rgba(0,0,0,0.04)]" />
        <span className="kroma-wordmark-sweep text-xl font-semibold tracking-[-0.04em] text-zinc-950">
          kroma<span className="text-zinc-400">.</span>
        </span>
      </div>
    </div>
  );
}
