"use client";

import React, { useEffect, useRef, useState } from "react";
import { StudioState } from "@/types/frame";
import { BackgroundLayer } from "./BackgroundLayer";
import { BrowserFrame } from "@/components/frames/BrowserFrame";
import { TerminalFrame } from "@/components/frames/TerminalFrame";
import { CodeEditorFrame } from "@/components/frames/CodeEditorFrame";
import { MinimalCardFrame } from "@/components/frames/MinimalCardFrame";
import { DeviceMockupFrame } from "@/components/frames/DeviceMockupFrame";

interface FrameStageProps {
  state: StudioState;
  exportRef: React.RefObject<HTMLDivElement | null>;
  onUploadClick: () => void;
}

export function FrameStage({
  state,
  exportRef,
  onUploadClick,
}: FrameStageProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0.5);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const updateScale = () => {
      const rect = el.getBoundingClientRect();
      const pad = 48;
      const availW = Math.max(100, rect.width - pad);
      const availH = Math.max(100, rect.height - pad);
      const next = Math.min(
        availW / state.canvas.width,
        availH / state.canvas.height,
        1,
      );
      setScale(next);
    };

    updateScale();
    const observer = new ResizeObserver(updateScale);
    observer.observe(el);
    return () => observer.disconnect();
  }, [state.canvas.width, state.canvas.height]);

  const renderFrame = () => {
    switch (state.frame.style) {
      case "browser":
        return <BrowserFrame state={state} onUploadClick={onUploadClick} />;
      case "terminal":
        return <TerminalFrame state={state} onUploadClick={onUploadClick} />;
      case "code":
        return <CodeEditorFrame state={state} onUploadClick={onUploadClick} />;
      case "card":
        return <MinimalCardFrame state={state} onUploadClick={onUploadClick} />;
      case "device-laptop":
      case "device-phone":
        return (
          <DeviceMockupFrame state={state} onUploadClick={onUploadClick} />
        );
      default:
        return <BrowserFrame state={state} onUploadClick={onUploadClick} />;
    }
  };

  return (
    <div
      ref={containerRef}
      className="relative flex flex-1 items-center justify-center overflow-hidden bg-transparent p-6 pb-20"
    >
      <div
        style={{
          width: state.canvas.width * scale,
          height: state.canvas.height * scale,
        }}
        className="relative shrink-0 shadow-[0_18px_50px_rgba(20,18,14,0.12)] ring-1 ring-black/6"
      >
        <div
          ref={exportRef}
          style={{
            width: state.canvas.width,
            height: state.canvas.height,
            transform: `scale(${scale})`,
            transformOrigin: "top left",
            padding: `${state.frame.paddingY ?? state.frame.padding}px ${state.frame.paddingX ?? state.frame.padding}px`,
          }}
          className="relative flex items-center justify-center overflow-hidden bg-black"
        >
          <BackgroundLayer config={state.background} />
          <div className="relative z-10 flex h-full w-full flex-col gap-4">
            {state.overlay.enabled && state.overlay.position === "top" && (
              <div className="flex shrink-0 items-center justify-between px-1">
                <div>
                  {state.overlay.title && (
                    <h2 className="text-xl font-bold tracking-tight text-white drop-shadow">
                      {state.overlay.title}
                    </h2>
                  )}
                  {state.overlay.subtitle && (
                    <p className="text-sm text-white/75 drop-shadow">
                      {state.overlay.subtitle}
                    </p>
                  )}
                </div>
                {state.overlay.badge && (
                  <span className="rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-semibold text-white backdrop-blur-md">
                    {state.overlay.badge}
                  </span>
                )}
              </div>
            )}

            <div
              className="min-h-0 flex-1 transition-transform duration-300"
              style={
                (state.frame.tiltX ?? 0) !== 0 || (state.frame.tiltY ?? 0) !== 0
                  ? {
                      transform: `perspective(1200px) rotateX(${state.frame.tiltX ?? 0}deg) rotateY(${state.frame.tiltY ?? 0}deg)`,
                    }
                  : undefined
              }
            >
              {renderFrame()}
            </div>

            {state.overlay.enabled && state.overlay.position === "bottom" && (
              <div className="flex shrink-0 items-center justify-between px-1">
                <div>
                  {state.overlay.title && (
                    <h2 className="text-xl font-bold tracking-tight text-white drop-shadow">
                      {state.overlay.title}
                    </h2>
                  )}
                  {state.overlay.subtitle && (
                    <p className="text-sm text-white/75 drop-shadow">
                      {state.overlay.subtitle}
                    </p>
                  )}
                </div>
                {state.overlay.badge && (
                  <span className="rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-semibold text-white backdrop-blur-md">
                    {state.overlay.badge}
                  </span>
                )}
              </div>
            )}
            {state.watermark.enabled && state.watermark.text && (
              <div
                className={`pointer-events-none absolute right-2 z-20 rounded-full border border-white/15 bg-black/35 px-2.5 py-0.5 text-[11px] font-medium text-white/80 backdrop-blur-md ${
                  state.overlay.enabled && state.overlay.position === "bottom"
                    ? "top-1.5"
                    : "bottom-1.5"
                }`}
              >
                {state.watermark.text}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
