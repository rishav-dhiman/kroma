'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import {
  BookmarkPlus,
  Box,
  Check,
  ChevronDown,
  CircleDot,
  Code2,
  Copy,
  Download,
  FlipHorizontal,
  Globe,
  Image as ImageIcon,
  Layers,
  Link2,
  Loader2,
  Maximize2,
  Minus,
  Moon,
  Palette,
  Plus,
  RotateCcw,
  RotateCw,
  Sun,
  Trash2,
  Type,
  Upload,
} from 'lucide-react';
import { FrameStyle, StudioState } from '@/types/frame';
import { BACKGROUND_PRESETS, CANVAS_PRESETS, INITIAL_STUDIO_STATE } from '@/lib/presets';
import { copyFrameToClipboard, exportFrameImage } from '@/lib/export';
import {
  decodePresetFromHash,
  deletePreset,
  encodePresetToHash,
  clearWatermarkPreference,
  loadSavedPresets,
  loadWatermarkPreference,
  SavedPreset,
  saveWatermarkPreference,
  savePreset,
} from '@/lib/storage';
import { buildMeshBackgroundCss } from '@/components/canvas/BackgroundLayer';
import { FrameStage } from '@/components/canvas/FrameStage';
import { MeshGradientEditor } from '@/components/editor/MeshGradientEditor';
import { Logo } from '@/components/studio/Logo';
import { FrameWireframe } from '@/components/studio/FrameWireframe';
import { SelectMenu } from '@/components/studio/SelectMenu';
import { ToolbarSelectMenu } from '@/components/studio/ToolbarSelectMenu';

type InspectorTab = 'frame' | 'background' | 'canvas' | 'code' | 'image';

const FRAME_OPTIONS: Array<{ id: FrameStyle; label: string }> = [
  { id: 'browser', label: 'Browser' },
  { id: 'terminal', label: 'Terminal' },
  { id: 'code', label: 'Code Editor' },
  { id: 'card', label: 'Minimal Card' },
  { id: 'device-laptop', label: 'Laptop' },
  { id: 'device-phone', label: 'Phone' },
];

export function StudioShell() {
  const [state, setState] = useState<StudioState>(INITIAL_STUDIO_STATE);
  const [activeTab, setActiveTab] = useState<InspectorTab>('frame');
  const [savedPresets, setSavedPresets] = useState<SavedPreset[]>([]);

  useEffect(() => {
    const decoded = decodePresetFromHash(window.location.hash);
    const watermarkPreference = loadWatermarkPreference();
    const pendingImg = sessionStorage.getItem('kroma-pending-image');
    const mode = new URLSearchParams(window.location.search).get('mode');
    if (pendingImg) sessionStorage.removeItem('kroma-pending-image');

    const raf = requestAnimationFrame(() => {
      if (decoded) {
        setState((previous) => ({
          ...previous,
          ...decoded,
          frame: { ...INITIAL_STUDIO_STATE.frame, ...decoded.frame },
          overlay: { ...INITIAL_STUDIO_STATE.overlay, ...decoded.overlay },
          watermark: {
            ...INITIAL_STUDIO_STATE.watermark,
            ...decoded.watermark,
            enabled:
              decoded.watermark?.enabled ??
              watermarkPreference ??
              INITIAL_STUDIO_STATE.watermark.enabled,
          },
          code: { ...INITIAL_STUDIO_STATE.code, ...decoded.code },
          background: { ...INITIAL_STUDIO_STATE.background, ...decoded.background },
          canvas: { ...INITIAL_STUDIO_STATE.canvas, ...decoded.canvas },
        }));
      } else if (watermarkPreference !== null) {
        setState((previous) => ({
          ...previous,
          watermark: { ...previous.watermark, enabled: watermarkPreference },
        }));
      }

      setSavedPresets(loadSavedPresets());

      if (pendingImg) {
        setState((previous) => ({
          ...previous,
          inputMode: 'image',
          imageUrl: pendingImg,
        }));
      } else if (mode === 'code') {
        setState((previous) => ({ ...previous, inputMode: 'code' }));
        setActiveTab('code');
      } else if (mode === 'url') {
        setState((p) => ({ ...p, inputMode: 'image' }));
        setActiveTab('image');
      }
    });
    return () => cancelAnimationFrame(raf);
  }, []);
  const [exporting, setExporting] = useState(false);
  const [exportMenuOpen, setExportMenuOpen] = useState(false);
  const [lastExportSize, setLastExportSize] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [shared, setShared] = useState(false);
  const [captureUrl, setCaptureUrl] = useState('');
  const [capturing, setCapturing] = useState(false);
  const [forceRefreshing, setForceRefreshing] = useState(false);
  const [captureError, setCaptureError] = useState<string | null>(null);
  const exportRef = useRef<HTMLDivElement>(null);
  const exportMenuRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!exportMenuOpen) return;
    const onPointerDown = (e: MouseEvent) => {
      if (exportMenuRef.current && !exportMenuRef.current.contains(e.target as Node)) {
        setExportMenuOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setExportMenuOpen(false);
    };
    window.addEventListener('mousedown', onPointerDown);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('mousedown', onPointerDown);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [exportMenuOpen]);

  const loadImageFile = useCallback((file: File) => {
    if (!file.type.startsWith('image/')) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setState((prev) => ({
          ...prev,
          inputMode: 'image',
          imageUrl: reader.result as string,
        }));
        setActiveTab('image');
      }
    };
    reader.readAsDataURL(file);
  }, []);

  useEffect(() => {
    const handlePaste = (e: ClipboardEvent) => {
      const items = e.clipboardData?.items;
      if (!items) return;
      for (const item of items) {
        if (item.type.startsWith('image/')) {
          const file = item.getAsFile();
          if (file) {
            loadImageFile(file);
            break;
          }
        }
      }
    };
    window.addEventListener('paste', handlePaste);
    return () => window.removeEventListener('paste', handlePaste);
  }, [loadImageFile]);

  const handleShareLink = async () => {
    const hash = encodePresetToHash(state);
    const shareUrl = `${window.location.origin}${window.location.pathname}${hash}`;
    window.history.replaceState(null, '', hash);
    try {
      await navigator.clipboard.writeText(shareUrl);
      setShared(true);
      setTimeout(() => setShared(false), 1800);
    } catch {
      // ignore
    }
  };

  const [presetModalOpen, setPresetModalOpen] = useState(false);
  const [presetNameInput, setPresetNameInput] = useState('');
  const [presetsMenuOpen, setPresetsMenuOpen] = useState(false);
  const presetsMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!presetsMenuOpen) return;
    const onPointerDown = (e: MouseEvent) => {
      if (presetsMenuRef.current && !presetsMenuRef.current.contains(e.target as Node)) {
        setPresetsMenuOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setPresetsMenuOpen(false);
    };
    window.addEventListener('mousedown', onPointerDown);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('mousedown', onPointerDown);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [presetsMenuOpen]);

  const handleSavePreset = () => {
    setPresetNameInput(state.frame.tabTitle || 'My Preset');
    setPresetModalOpen(true);
  };

  const confirmSavePreset = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = presetNameInput.trim();
    if (!trimmed) return;
    setSavedPresets(savePreset(trimmed, state));
    setPresetModalOpen(false);
  };

  const handleCaptureUrl = async (force = false) => {
    if (!captureUrl.trim()) return;
    setCapturing(true);
    setForceRefreshing(force);
    setCaptureError(null);
    try {
      const res = await fetch('/api/capture', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          url: captureUrl.trim(),
          width: state.canvas.width,
          height: state.canvas.height,
          force,
        }),
      });
      const data = (await res.json()) as { dataUrl?: string; url?: string; error?: string };
      if (!res.ok || !data.dataUrl) {
        setCaptureError(data.error || 'Failed to capture URL');
        return;
      }
      setState((p) => ({
        ...p,
        inputMode: 'image',
        imageUrl: data.dataUrl!,
        frame: { ...p.frame, url: data.url || p.frame.url },
      }));
      setActiveTab('image');
    } catch {
      setCaptureError('Network error while capturing URL');
    } finally {
      setCapturing(false);
      setForceRefreshing(false);
    }
  };

  const handleExport = useCallback(async () => {
    if (!exportRef.current) return;
    setExporting(true);
    try {
      const { sizeBytes } = await exportFrameImage(exportRef.current, {
        width: state.canvas.width,
        height: state.canvas.height,
        scale: state.exportScale,
        format: state.exportFormat,
        quality: state.exportQuality,
      });
      const kb = sizeBytes / 1024;
      setLastExportSize(kb >= 1024 ? `${(kb / 1024).toFixed(2)} MB` : `${Math.round(kb)} KB`);
    } finally {
      setExporting(false);
    }
  }, [
    state.canvas.width,
    state.canvas.height,
    state.exportScale,
    state.exportFormat,
    state.exportQuality,
  ]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      const isEditing = tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT';

      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 's') {
        e.preventDefault();
        handleExport();
        return;
      }

      if (!isEditing && !e.ctrlKey && !e.metaKey && !e.altKey) {
        const idx = Number(e.key) - 1;
        if (idx >= 0 && idx < FRAME_OPTIONS.length) {
          setState((p) => ({
            ...p,
            frame: { ...p.frame, style: FRAME_OPTIONS[idx].id },
          }));
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleExport]);

  const handleCopy = async () => {
    if (!exportRef.current) return;
    try {
      await copyFrameToClipboard(exportRef.current, {
        width: state.canvas.width,
        height: state.canvas.height,
        scale: state.exportScale,
      });
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard API may be blocked in non-HTTPS contexts
    }
  };

  const quickPresets = BACKGROUND_PRESETS.slice(0, 5);
  const isTilted = (state.frame.tiltX ?? 0) !== 0 || (state.frame.tiltY ?? 0) !== 0;

  return (
    <div
      className="flex min-h-[100svh] w-full flex-col overflow-x-hidden bg-[#FAFAFB] text-[#18181B] lg:h-screen lg:min-h-0 lg:overflow-hidden"
      onDragOver={(e) => e.preventDefault()}
      onDrop={(e) => {
        e.preventDefault();
        const file = e.dataTransfer.files?.[0];
        if (file) loadImageFile(file);
      }}
    >
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={(e) => {
          const file = e.target.files?.[0];
          if (file) loadImageFile(file);
        }}
      />

      {/* Top Header (SUPERRBOOK Architectural Bar) */}
      <header className="relative z-30 flex h-14 shrink-0 items-center justify-between border-b border-[#E4E4E7] bg-[#FAFAFB] px-4 sm:px-6">
        <div className="flex min-w-0 items-center gap-2 sm:gap-6">
          <Link
            href="/"
            className="flex shrink-0 items-center gap-2.5 transition-opacity hover:opacity-80"
            title="Back to Home"
          >
            <Logo className="h-8 w-8 shadow-[0_1px_4px_rgba(0,0,0,0.04)]" />
          </Link>

          <div className="hidden items-center gap-1.5 text-xs text-[#A1A1AA] lg:flex">
            <span>Studio</span>
            <span>/</span>
            <span className="font-medium text-[#18181B]">
              {FRAME_OPTIONS.find((f) => f.id === state.frame.style)?.label ?? 'Browser'} Frame
            </span>
            <span className="ml-2 rounded-full border border-[#E4E4E7] bg-white px-2.5 py-0.5 font-mono text-[10px] text-[#52525B] tabular-nums">
              {state.canvas.width} × {state.canvas.height}
            </span>
          </div>
        </div>

        {/* Soft Square Action Buttons + Export */}
        <div className="flex shrink-0 items-center gap-0.5 sm:gap-2">
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="inline-flex h-8 w-8 items-center justify-center rounded-xl border border-[#E4E4E7] bg-white text-xs font-medium text-[#27272A] shadow-[0_1px_4px_rgba(20,18,14,0.04)] transition hover:border-[#D4D4D8] hover:text-[#18181B] sm:h-9 sm:w-auto sm:gap-1.5 sm:px-3"
            title="Upload screenshot"
          >
            <Upload className="h-3.5 w-3.5" /> <span className="hidden sm:inline">Upload</span>
          </button>

          <div ref={presetsMenuRef} className="relative">
            <button
              type="button"
              onClick={() => setPresetsMenuOpen((v) => !v)}
              className="flex h-8 w-8 items-center justify-center rounded-xl border border-[#E4E4E7] bg-white text-[#52525B] shadow-[0_1px_4px_rgba(20,18,14,0.04)] transition hover:border-[#D4D4D8] hover:text-[#18181B] sm:h-9 sm:w-9"
              title="Saved Presets"
            >
              <BookmarkPlus className="h-4 w-4" />
            </button>

            {presetsMenuOpen && (
              <div className="absolute right-0 top-11 z-50 w-64 rounded-2xl border border-[#E4E4E7] bg-white p-2 shadow-[0_12px_32px_rgba(0,0,0,0.1)]">
                <button
                  type="button"
                  onClick={() => {
                    setPresetsMenuOpen(false);
                    handleSavePreset();
                  }}
                  className="flex w-full items-center gap-2 rounded-xl px-3 py-2 text-left text-xs font-semibold text-zinc-950 transition hover:bg-zinc-100"
                >
                  <BookmarkPlus className="h-3.5 w-3.5 text-zinc-700" />
                  <span>Save Current as Preset</span>
                </button>

                <div className="my-1.5 border-t border-[#E4E4E7]" />

                <div className="px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-zinc-400">
                  Saved Presets ({savedPresets.length})
                </div>

                {savedPresets.length === 0 ? (
                  <p className="px-3 py-2 text-xs text-zinc-400">No saved presets yet.</p>
                ) : (
                  <div className="max-h-56 space-y-1 overflow-y-auto">
                    {savedPresets.map((preset) => (
                      <div
                        key={preset.id}
                        className="flex items-center justify-between rounded-xl px-3 py-1.5 text-xs transition hover:bg-zinc-50"
                      >
                        <button
                          type="button"
                          onClick={() => {
                            setState((p) => ({
                              ...p,
                              ...preset.state,
                              frame: { ...INITIAL_STUDIO_STATE.frame, ...preset.state.frame },
                              overlay: { ...INITIAL_STUDIO_STATE.overlay, ...preset.state.overlay },
                              watermark: {
                                ...INITIAL_STUDIO_STATE.watermark,
                                ...preset.state.watermark,
                              },
                            }));
                            setPresetsMenuOpen(false);
                          }}
                          className="flex-1 truncate text-left font-medium text-[#18181B]"
                        >
                          {preset.name}
                        </button>
                        <button
                          type="button"
                          onClick={() => setSavedPresets(deletePreset(preset.id))}
                          className="ml-2 text-[#A1A1AA] hover:text-rose-500"
                          title="Delete preset"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={handleShareLink}
            className="flex h-8 w-8 items-center justify-center rounded-xl border border-[#E4E4E7] bg-white text-[#52525B] shadow-[0_1px_4px_rgba(20,18,14,0.04)] transition hover:border-[#D4D4D8] hover:text-[#18181B] sm:h-9 sm:w-9"
            title="Copy shareable preset URL"
          >
            {shared ? <Check className="h-4 w-4 text-emerald-600" /> : <Link2 className="h-4 w-4" />}
          </button>

          <button
            type="button"
            onClick={() => {
              clearWatermarkPreference();
              setState(INITIAL_STUDIO_STATE);
            }}
            className="flex h-8 w-8 items-center justify-center rounded-xl border border-[#E4E4E7] bg-white text-[#52525B] shadow-[0_1px_4px_rgba(20,18,14,0.04)] transition hover:border-[#D4D4D8] hover:text-[#18181B] sm:h-9 sm:w-9"
            title="Reset to defaults"
          >
            <RotateCcw className="h-4 w-4" />
          </button>

          <span className="mx-1 hidden h-5 w-px bg-[#E4E4E7] sm:block" />

          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex h-8 w-8 items-center justify-center rounded-xl border border-[#E4E4E7] bg-white text-xs font-medium text-[#27272A] shadow-[0_1px_4px_rgba(20,18,14,0.04)] transition hover:border-[#D4D4D8] hover:text-[#18181B] sm:h-9 sm:w-auto sm:gap-1.5 sm:px-3"
            title={copied ? 'Copied' : 'Copy frame'}
          >
            {copied ? <Check className="h-3.5 w-3.5 text-emerald-600" /> : <Copy className="h-3.5 w-3.5" />}
            <span className="hidden sm:inline">{copied ? 'Copied' : 'Copy'}</span>
          </button>

          <div ref={exportMenuRef} className="relative">
            <button
              type="button"
              onClick={() => setExportMenuOpen((o) => !o)}
              disabled={exporting}
              className="inline-flex h-8 items-center gap-0.5 rounded-full bg-zinc-950 px-2 text-xs font-semibold text-white shadow-sm transition hover:bg-zinc-800 active:scale-[0.98] disabled:opacity-50 sm:h-9 sm:gap-1.5 sm:px-4"
            >
              <Download className="h-3.5 w-3.5" />
              <span className="sm:hidden">{exporting ? 'Exporting…' : 'Export'}</span>
              <span className="hidden sm:inline">
                {exporting
                  ? 'Exporting…'
                  : `Export ${state.exportScale}× ${state.exportFormat.toUpperCase()}`}
              </span>
              {lastExportSize && !exporting && (
                <span className="ml-1 rounded-full bg-white/15 px-1.5 py-0.5 text-[10px] font-medium text-white tabular-nums">
                  {lastExportSize}
                </span>
              )}
              <ChevronDown className="h-3.5 w-3.5 opacity-75" />
            </button>

            {exportMenuOpen && (
              <div className="absolute right-0 z-50 mt-2 w-64 space-y-3.5 rounded-2xl border border-[#E4E4E7] bg-[#FAFAFB]/95 p-4 shadow-[0_16px_40px_rgba(20,18,14,0.12)] backdrop-blur-xl">
                <div>
                  <span className="mb-1.5 block text-[11px] font-medium text-[#71717A]">
                    Format
                  </span>
                  <div className="grid grid-cols-3 gap-1 rounded-xl border border-[#E4E4E7] bg-[#F1F1F4] p-1">
                    {(['webp', 'png', 'jpeg'] as const).map((fmt) => (
                      <button
                        key={fmt}
                        type="button"
                        onClick={() => setState((p) => ({ ...p, exportFormat: fmt }))}
                        className={`rounded-lg py-1 text-xs font-medium uppercase transition ${
                          state.exportFormat === fmt
                            ? 'bg-white text-[#18181B] shadow-sm'
                            : 'text-[#52525B] hover:text-[#18181B]'
                        }`}
                      >
                        {fmt}
                      </button>
                    ))}
                  </div>
                </div>

                {state.exportFormat !== 'png' && (
                  <label className="block space-y-1.5">
                    <div className="flex justify-between text-[11px] text-[#71717A]">
                      <span>Quality</span>
                      <span className="font-mono text-[#18181B] tabular-nums">{state.exportQuality}%</span>
                    </div>
                    <input
                      type="range"
                      min={70}
                      max={100}
                      value={state.exportQuality}
                      onChange={(e) =>
                        setState((p) => ({ ...p, exportQuality: Number(e.target.value) }))
                      }
                      className="w-full"
                    />
                  </label>
                )}

                <div>
                  <span className="mb-1.5 block text-[11px] font-medium text-[#71717A]">
                    Scale
                  </span>
                  <div className="grid grid-cols-2 gap-1 rounded-xl border border-[#E4E4E7] bg-[#F1F1F4] p-1">
                    {([1, 2] as const).map((scale) => (
                      <button
                        key={scale}
                        type="button"
                        onClick={() => setState((p) => ({ ...p, exportScale: scale }))}
                        className={`rounded-lg py-1 text-xs font-medium transition ${
                          state.exportScale === scale
                            ? 'bg-white text-[#18181B] shadow-sm'
                            : 'text-[#52525B] hover:text-[#18181B]'
                        }`}
                      >
                        {scale}× ({state.canvas.width * scale}×{state.canvas.height * scale})
                      </button>
                    ))}
                  </div>
                </div>

                <button
                  type="button"
                  disabled={exporting}
                  onClick={async () => {
                    await handleExport();
                    setExportMenuOpen(false);
                  }}
                  className="flex w-full items-center justify-center gap-1.5 rounded-full bg-zinc-950 py-2 text-xs font-semibold text-white shadow-sm transition hover:bg-zinc-800 active:scale-[0.98] disabled:opacity-50"
                >
                  <Download className="h-3.5 w-3.5" />
                  Download {state.exportFormat.toUpperCase()}
                </button>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Main 2-Column Stage + Right Tactile Bento Inspector */}
      <div className="relative flex flex-1 flex-col overflow-visible bg-[#FAFAFB] lg:min-h-0 lg:flex-row lg:overflow-hidden">
        {/* Center Stage Well + Bottom Floating Dock */}
        <div className="relative flex h-[55svh] min-h-80 max-h-[36rem] w-full min-w-0 flex-none flex-col p-3 sm:p-4 lg:h-auto lg:min-h-0 lg:max-h-none lg:flex-1 lg:p-5">
          <div
            className="relative flex min-h-0 flex-1 overflow-hidden rounded-3xl border border-zinc-200/80 shadow-[inset_0_1px_0_rgba(255,255,255,0.9),inset_0_2px_12px_rgba(0,0,0,0.025)]"
            style={{
              background:
                'radial-gradient(ellipse 80% 70% at 50% 45%, #FFFFFF 0%, #F4F4F6 70%, #ECECEE 100%)',
            }}
          >
            <FrameStage
              state={state}
              exportRef={exportRef}
              onUploadClick={() => fileInputRef.current?.click()}
            />

            {/* Floating Bottom Quick-Dock */}
            <div className="pointer-events-none absolute inset-x-3 bottom-3 z-20 sm:inset-x-4 md:inset-x-auto md:bottom-4 md:left-1/2 md:w-max md:-translate-x-1/2">
              <div className="pointer-events-auto grid w-full grid-cols-[0.9fr_1.1fr] gap-1 rounded-2xl border border-[#E4E4E7] bg-white/90 p-1.5 text-[11.5px] shadow-[0_8px_28px_rgba(20,18,14,0.08)] backdrop-blur-2xl md:hidden">
                <div className="min-w-0">
                  <ToolbarSelectMenu
                    ariaLabel="Content type"
                    value={state.inputMode}
                    icon={state.inputMode === 'image' ? ImageIcon : Code2}
                    options={[
                      { value: 'image', label: 'Screenshot' },
                      { value: 'code', label: 'Code' },
                    ]}
                    onChange={(inputMode) => {
                      setState((p) => ({ ...p, inputMode }));
                      setActiveTab(inputMode);
                    }}
                  />
                </div>

                <div className="min-w-0">
                  <ToolbarSelectMenu
                    ariaLabel="Frame style"
                    value={state.frame.style}
                    options={FRAME_OPTIONS.map((option) => ({
                      value: option.id,
                      label: option.label,
                    }))}
                    onChange={(style) => {
                      setState((p) => ({ ...p, frame: { ...p.frame, style } }));
                    }}
                  />
                </div>
              </div>

              <div className="pointer-events-auto hidden h-10 w-max items-center gap-0.5 rounded-full border border-[#E4E4E7] bg-white/90 p-1 text-[11.5px] shadow-[0_8px_28px_rgba(20,18,14,0.08)] backdrop-blur-2xl md:flex">
                <div className="flex items-center gap-0.5">
                  <button
                    type="button"
                    onClick={() => {
                      setState((p) => ({ ...p, inputMode: 'image' }));
                      setActiveTab('image');
                    }}
                    className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-medium transition active:scale-[0.97] ${
                      state.inputMode === 'image'
                        ? 'bg-[#F1F1F4] text-[#18181B] ring-1 ring-black/8'
                        : 'text-[#52525B] hover:text-[#18181B]'
                    }`}
                  >
                    <ImageIcon className="h-3.5 w-3.5" /> Screenshot
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setState((p) => ({ ...p, inputMode: 'code' }));
                      setActiveTab('code');
                    }}
                    className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-medium transition active:scale-[0.97] ${
                      state.inputMode === 'code'
                        ? 'bg-[#F1F1F4] text-[#18181B] ring-1 ring-black/8'
                        : 'text-[#52525B] hover:text-[#18181B]'
                    }`}
                  >
                    <Code2 className="h-3.5 w-3.5" /> Code
                  </button>
                </div>

                <span className="mx-1 h-4 w-px bg-[#E4E4E7]" />

                <div className="flex items-center">
                  {FRAME_OPTIONS.map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() =>
                        setState((p) => ({
                          ...p,
                          frame: { ...p.frame, style: opt.id },
                        }))
                      }
                      className={`rounded-full px-2.5 py-1 font-medium whitespace-nowrap transition active:scale-[0.97] ${
                        state.frame.style === opt.id
                          ? 'bg-[#F1F1F4] text-[#18181B]'
                          : 'text-[#52525B] hover:text-[#18181B]'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Tactile Bento Inspector (SUPERRBOOK Style) */}
        <aside className="mx-auto flex w-full max-w-[380px] shrink-0 flex-col border-t border-[#E4E4E7] bg-[#FAFAFB] lg:mx-0 lg:min-h-0 lg:w-87 lg:max-w-none lg:border-t-0 lg:border-l">
          {/* Segmented Pill Tab Bar */}
          <div className="mx-4 mt-4 grid grid-cols-4 gap-1 rounded-2xl border border-[#E4E4E7] bg-[#F1F1F4] p-1">
            {(
              [
                { id: 'frame', label: 'Frame', icon: Layers },
                { id: 'background', label: 'Mesh', icon: Palette },
                { id: 'canvas', label: 'Canvas', icon: Maximize2 },
                state.inputMode === 'image'
                  ? ({ id: 'image', label: 'Image', icon: ImageIcon } as const)
                  : ({ id: 'code', label: 'Code', icon: Code2 } as const),
              ] as const
            ).map((tab) => {
              const Icon = tab.icon;
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex flex-col items-center gap-0.5 rounded-xl py-1.5 text-[10.5px] font-medium transition ${
                    active
                      ? 'bg-white text-[#18181B] shadow-[0_1px_4px_rgba(20,18,14,0.06)]'
                      : 'text-[#71717A] hover:text-[#18181B]'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* Inspector Body */}
          <div className="flex-none overflow-visible overscroll-contain p-4 lg:min-h-0 lg:flex-1 lg:overflow-y-auto lg:will-change-scroll lg:transform-[translateZ(0)] lg:scrollbar-gutter-stable">
            {activeTab === 'frame' && (
              <div className="space-y-5">
                {/* Section 1: Theme Style (5 Square Swatch Tiles + Checkmark Badge) */}
                <div>
                  <div className="mb-2.5 flex items-center justify-between">
                    <span className="text-[13px] font-semibold tracking-tight text-[#18181B]">
                      Backdrop Style
                    </span>
                    <button
                      type="button"
                      onClick={() => setActiveTab('background')}
                      className="text-[11px] font-medium text-[#71717A] hover:text-[#18181B]"
                    >
                      All {BACKGROUND_PRESETS.length} →
                    </button>
                  </div>
                  <div className="grid grid-cols-5 gap-2">
                    {quickPresets.map((preset) => {
                      const active = state.background.presetId === preset.id;
                      return (
                        <button
                          key={preset.id}
                          type="button"
                          onClick={() =>
                            setState((p) => ({
                              ...p,
                              background: { presetId: preset.id, ...preset.config },
                            }))
                          }
                          title={preset.name}
                          className={`relative flex h-12 items-center justify-center rounded-2xl border p-1 transition ${
                            active
                              ? 'border-[#18181B] bg-white shadow-[0_2px_10px_rgba(20,18,14,0.08)]'
                              : 'border-[#E4E4E7] bg-white hover:border-[#D4D4D8]'
                          }`}
                        >
                          {active && (
                            <span className="absolute -top-1.5 -right-1.5 z-10 flex h-4.5 w-4.5 items-center justify-center rounded-full bg-[#18181B] text-white shadow">
                              <Check className="h-2.5 w-2.5 stroke-3" />
                            </span>
                          )}
                          <span
                            className="block h-full w-full rounded-xl shadow-inner"
                            style={{
                              background: buildMeshBackgroundCss({
                                presetId: preset.id,
                                ...preset.config,
                              }),
                            }}
                          />
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Section 2: Tactile Bento Widget Grid (SUPERRBOOK Signature) */}
                <div>
                  <span className="mb-2.5 block text-[13px] font-semibold tracking-tight text-[#18181B]">
                    Frame Studio
                  </span>

                  <div className="grid grid-cols-12 gap-2.5">
                    {/* Left 2x2 Large Card: Frame Style */}
                    <div className="tactile-tile col-span-6 flex flex-col justify-between rounded-2xl border border-[#E4E4E7] bg-white p-3.5">
                      <div className="flex h-16 items-center justify-center">
                        <FrameWireframe style={state.frame.style} />
                      </div>
                      <div className="space-y-1.5">
                        <span className="block text-[10.5px] font-medium text-[#71717A]">
                          Frame Style
                        </span>
                        <SelectMenu
                          value={state.frame.style}
                          options={FRAME_OPTIONS.map((o) => ({ value: o.id, label: o.label }))}
                          onChange={(style) =>
                            setState((p) => ({
                              ...p,
                              frame: { ...p.frame, style },
                            }))
                          }
                        />
                      </div>
                    </div>

                    {/* Right Top: 2 Circular Icon Buttons with Captions */}
                    <div className="col-span-6 grid grid-cols-2 gap-2">
                      <div className="flex flex-col items-center justify-center gap-1.5 py-1">
                        <button
                          type="button"
                          onClick={() =>
                            setState((p) => ({
                              ...p,
                              frame: {
                                ...p.frame,
                                chromeTheme: p.frame.chromeTheme === 'light' ? 'dark' : 'light',
                              },
                            }))
                          }
                          className={`tactile-tile flex h-12 w-12 items-center justify-center rounded-full border transition active:scale-[0.95] ${
                            state.frame.chromeTheme === 'dark'
                              ? 'border-[#18181B]/20 bg-[#F1F1F4] text-[#18181B] ring-1 ring-[#18181B]/15'
                              : 'border-[#E4E4E7] bg-white text-[#52525B] hover:border-[#D4D4D8] hover:text-[#18181B]'
                          }`}
                          title="Toggle Chrome Theme"
                        >
                          {state.frame.chromeTheme === 'dark' ? (
                            <Moon className="h-4.5 w-4.5" />
                          ) : (
                            <Sun className="h-4.5 w-4.5" />
                          )}
                        </button>
                        <span className="text-[10.5px] font-medium text-[#52525B]">
                          {state.frame.chromeTheme === 'dark' ? 'Dark' : 'Light'}
                        </span>
                      </div>

                      <div className="flex flex-col items-center justify-center gap-1.5 py-1">
                        <button
                          type="button"
                          onClick={() =>
                            setState((p) => ({
                              ...p,
                              frame: {
                                ...p.frame,
                                tiltX: isTilted ? 0 : 4,
                                tiltY: isTilted ? 0 : -6,
                              },
                            }))
                          }
                          className={`tactile-tile flex h-12 w-12 items-center justify-center rounded-full border transition active:scale-[0.95] ${
                            isTilted
                              ? 'border-[#18181B]/20 bg-[#F1F1F4] text-[#18181B] ring-1 ring-[#18181B]/15'
                              : 'border-[#E4E4E7] bg-white text-[#52525B] hover:border-[#D4D4D8] hover:text-[#18181B]'
                          }`}
                          title="Toggle 3D Tilt"
                        >
                          <Box className="h-4.5 w-4.5" />
                        </button>
                        <span className="text-[10.5px] font-medium text-[#52525B]">3D Tilt</span>
                      </div>

                      {/* Bottom-Right Tall Vertical Pill: Padding (X / Y) */}
                      <div className="tactile-tile flex flex-col items-center justify-between rounded-2xl border border-[#E4E4E7] bg-white py-2">
                        <button
                          type="button"
                          onClick={() =>
                            setState((p) => {
                              const nextX = Math.min(140, (p.frame.paddingX ?? p.frame.padding) + 4);
                              const nextY = p.frame.linkPadding
                                ? nextX
                                : Math.min(140, (p.frame.paddingY ?? p.frame.padding) + 4);
                              return {
                                ...p,
                                frame: { ...p.frame, padding: nextX, paddingX: nextX, paddingY: nextY },
                              };
                            })
                          }
                          className="rounded-lg p-1 text-[#52525B] hover:bg-[#F4F4F6] hover:text-[#18181B]"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                        <div className="text-center">
                          <div className="font-mono text-[11px] font-semibold text-[#18181B] tabular-nums">
                            {state.frame.linkPadding
                              ? state.frame.paddingX ?? state.frame.padding
                              : `${state.frame.paddingX ?? 62}/${state.frame.paddingY ?? 34}`}
                          </div>
                          <button
                            type="button"
                            onClick={() =>
                              setState((p) => ({
                                ...p,
                                frame: {
                                  ...p.frame,
                                  linkPadding: !p.frame.linkPadding,
                                  paddingY: !p.frame.linkPadding
                                    ? p.frame.paddingX ?? p.frame.padding
                                    : p.frame.paddingY ?? 34,
                                },
                              }))
                            }
                            className="text-[9.5px] font-medium text-[#71717A] hover:text-[#18181B]"
                            title="Toggle equal vs separate X/Y padding"
                          >
                            {state.frame.linkPadding ? 'Pad (Eq)' : 'Pad X/Y'}
                          </button>
                        </div>
                        <button
                          type="button"
                          onClick={() =>
                            setState((p) => {
                              const nextX = Math.max(0, (p.frame.paddingX ?? p.frame.padding) - 4);
                              const nextY = p.frame.linkPadding
                                ? nextX
                                : Math.max(0, (p.frame.paddingY ?? p.frame.padding) - 4);
                              return {
                                ...p,
                                frame: { ...p.frame, padding: nextX, paddingX: nextX, paddingY: nextY },
                              };
                            })
                          }
                          className="rounded-lg p-1 text-[#52525B] hover:bg-[#F4F4F6] hover:text-[#18181B]"
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                      </div>

                      {/* Bottom-Right Tall Vertical Pill: Radius */}
                      <div className="tactile-tile flex flex-col items-center justify-between rounded-2xl border border-[#E4E4E7] bg-white py-2.5">
                        <button
                          type="button"
                          onClick={() =>
                            setState((p) => ({
                              ...p,
                              frame: {
                                ...p.frame,
                                cornerRadius: Math.min(36, p.frame.cornerRadius + 4),
                              },
                            }))
                          }
                          className="rounded-lg p-1 text-[#52525B] hover:bg-[#F4F4F6] hover:text-[#18181B]"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                        <div className="text-center">
                          <div className="font-mono text-xs font-semibold text-[#18181B] tabular-nums">
                            {state.frame.cornerRadius}
                          </div>
                          <div className="text-[10px] text-[#71717A]">Radius</div>
                        </div>
                        <button
                          type="button"
                          onClick={() =>
                            setState((p) => ({
                              ...p,
                              frame: {
                                ...p.frame,
                                cornerRadius: Math.max(0, p.frame.cornerRadius - 4),
                              },
                            }))
                          }
                          className="rounded-lg p-1 text-[#52525B] hover:bg-[#F4F4F6] hover:text-[#18181B]"
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>

                    {/* Bottom-Left Segmented Capsule (Dots | Overlay | Sign) */}
                    <div className="tactile-tile col-span-12 grid grid-cols-3 gap-1 rounded-2xl border border-[#E4E4E7] bg-white p-1.5">
                      <button
                        type="button"
                        onClick={() =>
                          setState((p) => ({
                            ...p,
                            frame: {
                              ...p.frame,
                              showTrafficLights: !p.frame.showTrafficLights,
                            },
                          }))
                        }
                        className={`flex flex-col items-center gap-1 rounded-xl py-2 text-[10.5px] font-medium transition active:scale-[0.96] ${
                          state.frame.showTrafficLights
                            ? 'bg-[#F1F1F4] text-[#18181B] ring-1 ring-black/8'
                            : 'text-[#71717A] hover:bg-[#F4F4F6] hover:text-[#18181B]'
                        }`}
                      >
                        <CircleDot className="h-3.5 w-3.5" />
                        Dots
                      </button>

                      <button
                        type="button"
                        onClick={() =>
                          setState((p) => ({
                            ...p,
                            overlay: { ...p.overlay, enabled: !p.overlay.enabled },
                          }))
                        }
                        className={`flex flex-col items-center gap-1 rounded-xl py-2 text-[10.5px] font-medium transition active:scale-[0.96] ${
                          state.overlay.enabled
                            ? 'bg-[#F1F1F4] text-[#18181B] ring-1 ring-black/8'
                            : 'text-[#71717A] hover:bg-[#F4F4F6] hover:text-[#18181B]'
                        }`}
                      >
                        <Type className="h-3.5 w-3.5" />
                        Header
                      </button>

                      <button
                        type="button"
                        aria-pressed={state.watermark.enabled}
                        title={
                          state.watermark.enabled
                            ? 'Signature enabled'
                            : 'Add signature to export'
                        }
                        onClick={() => {
                          const enabled = !state.watermark.enabled;
                          saveWatermarkPreference(enabled);
                          setState((p) => ({
                            ...p,
                            watermark: { ...p.watermark, enabled },
                          }));
                        }}
                        className={`flex flex-col items-center gap-1 rounded-xl py-2 text-[10.5px] font-medium transition active:scale-[0.96] ${
                          state.watermark.enabled
                            ? 'bg-[#F1F1F4] text-[#18181B] ring-1 ring-black/8'
                            : 'text-[#71717A] hover:bg-[#F4F4F6] hover:text-[#18181B]'
                        }`}
                      >
                        {state.watermark.enabled ? (
                          <Check className="h-3.5 w-3.5" />
                        ) : (
                          <BookmarkPlus className="h-3.5 w-3.5" />
                        )}
                        Sign
                      </button>
                    </div>
                  </div>
                </div>

                {/* Separate Horizontal / Vertical Padding Sliders when unlinked */}
                {!state.frame.linkPadding && (
                  <div className="grid grid-cols-2 gap-3 border-t border-[#E4E4E7] pt-3">
                    <label className="block space-y-1">
                      <div className="flex justify-between text-[11px] text-[#71717A]">
                        <span>Pad X</span>
                        <span className="font-mono tabular-nums">{state.frame.paddingX ?? 62}px</span>
                      </div>
                      <input
                        type="range"
                        min={0}
                        max={140}
                        value={state.frame.paddingX ?? 62}
                        onChange={(e) =>
                          setState((p) => ({
                            ...p,
                            frame: { ...p.frame, paddingX: Number(e.target.value) },
                          }))
                        }
                        className="w-full"
                      />
                    </label>
                    <label className="block space-y-1">
                      <div className="flex justify-between text-[11px] text-[#71717A]">
                        <span>Pad Y</span>
                        <span className="font-mono tabular-nums">{state.frame.paddingY ?? 34}px</span>
                      </div>
                      <input
                        type="range"
                        min={0}
                        max={140}
                        value={state.frame.paddingY ?? 34}
                        onChange={(e) =>
                          setState((p) => ({
                            ...p,
                            frame: { ...p.frame, paddingY: Number(e.target.value) },
                          }))
                        }
                        className="w-full"
                      />
                    </label>
                  </div>
                )}

                {/* Shadow Segmented Strip */}
                <div className="border-t border-[#E4E4E7] pt-4">
                  <span className="mb-2 block text-[11px] font-medium text-[#71717A]">
                    Shadow Depth
                  </span>
                  <div className="grid grid-cols-4 gap-1 rounded-xl border border-[#E4E4E7] bg-[#F1F1F4] p-1">
                    {(['none', 'soft', 'medium', 'dramatic'] as const).map((str) => (
                      <button
                        key={str}
                        type="button"
                        onClick={() =>
                          setState((p) => ({
                            ...p,
                            frame: { ...p.frame, shadowStrength: str },
                          }))
                        }
                        className={`rounded-lg py-1 text-[11px] font-medium capitalize transition ${
                          state.frame.shadowStrength === str
                            ? 'bg-white text-[#18181B] shadow-sm'
                            : 'text-[#52525B] hover:text-[#18181B]'
                        }`}
                      >
                        {str === 'dramatic' ? 'Max' : str === 'medium' ? 'Med' : str}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Contextual Frame Labels */}
                {state.frame.style === 'device-laptop' && (
                  <div className="space-y-2.5 border-t border-[#E4E4E7] pt-4">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-medium text-[#18181B]">Browser Header</span>
                      <button
                        type="button"
                        role="switch"
                        aria-checked={state.frame.showLaptopBrowserHeader}
                        onClick={() =>
                          setState((p) => ({
                            ...p,
                            frame: {
                              ...p.frame,
                              showLaptopBrowserHeader: !p.frame.showLaptopBrowserHeader,
                            },
                          }))
                        }
                        className={`relative h-5 w-9 rounded-full transition-colors ${
                          state.frame.showLaptopBrowserHeader ? 'bg-[#18181B]' : 'bg-[#E4E4E7]'
                        }`}
                      >
                        <span
                          className={`block h-4 w-4 rounded-full bg-white shadow transition-transform ${
                            state.frame.showLaptopBrowserHeader
                              ? 'translate-x-4.5'
                              : 'translate-x-0.5'
                          }`}
                        />
                      </button>
                    </div>
                    {state.frame.showLaptopBrowserHeader && (
                      <input
                        type="text"
                        value={state.frame.url}
                        onChange={(e) =>
                          setState((p) => ({
                            ...p,
                            frame: { ...p.frame, url: e.target.value },
                          }))
                        }
                        className="w-full rounded-xl border border-[#E4E4E7] bg-white px-3 py-1.5 text-xs text-[#18181B] focus:border-[#18181B] focus:outline-none"
                      />
                    )}
                  </div>
                )}

                {state.frame.style === 'browser' && (
                  <div className="space-y-2.5 border-t border-[#E4E4E7] pt-4">
                    <label className="block space-y-1">
                      <span className="text-[11px] font-medium text-[#71717A]">Tab Title</span>
                      <input
                        type="text"
                        value={state.frame.tabTitle}
                        onChange={(e) =>
                          setState((p) => ({
                            ...p,
                            frame: { ...p.frame, tabTitle: e.target.value },
                          }))
                        }
                        className="w-full rounded-xl border border-[#E4E4E7] bg-white px-3 py-1.5 text-xs text-[#18181B] focus:border-[#18181B] focus:outline-none"
                      />
                    </label>
                    <label className="block space-y-1">
                      <span className="text-[11px] font-medium text-[#71717A]">URL</span>
                      <input
                        type="text"
                        value={state.frame.url}
                        onChange={(e) =>
                          setState((p) => ({
                            ...p,
                            frame: { ...p.frame, url: e.target.value },
                          }))
                        }
                        className="w-full rounded-xl border border-[#E4E4E7] bg-white px-3 py-1.5 text-xs text-[#18181B] focus:border-[#18181B] focus:outline-none"
                      />
                    </label>
                  </div>
                )}

                {state.frame.style === 'terminal' && (
                  <div className="border-t border-[#E4E4E7] pt-4">
                    <label className="block space-y-1">
                      <span className="text-[11px] font-medium text-[#71717A]">Terminal Title</span>
                      <input
                        type="text"
                        value={state.frame.terminalTitle}
                        onChange={(e) =>
                          setState((p) => ({
                            ...p,
                            frame: { ...p.frame, terminalTitle: e.target.value },
                          }))
                        }
                        className="w-full rounded-xl border border-[#E4E4E7] bg-white px-3 py-1.5 text-xs text-[#18181B] focus:border-[#18181B] focus:outline-none"
                      />
                    </label>
                  </div>
                )}

                {state.frame.style === 'code' && (
                  <div className="border-t border-[#E4E4E7] pt-4">
                    <label className="block space-y-1">
                      <span className="text-[11px] font-medium text-[#71717A]">Filename</span>
                      <input
                        type="text"
                        value={state.frame.filename}
                        onChange={(e) =>
                          setState((p) => ({
                            ...p,
                            frame: { ...p.frame, filename: e.target.value },
                          }))
                        }
                        className="w-full rounded-xl border border-[#E4E4E7] bg-white px-3 py-1.5 text-xs text-[#18181B] focus:border-[#18181B] focus:outline-none"
                      />
                    </label>
                  </div>
                )}

                {/* Fine 3D Tilt X/Y when active */}
                {isTilted && (
                  <div className="space-y-2 border-t border-[#E4E4E7] pt-4">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-medium text-[#18181B]">3D Angle</span>
                      <button
                        type="button"
                        onClick={() =>
                          setState((p) => ({
                            ...p,
                            frame: { ...p.frame, tiltX: 0, tiltY: 0 },
                          }))
                        }
                        className="text-[11px] font-medium text-[#71717A] hover:text-[#18181B]"
                      >
                        Reset
                      </button>
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <label className="block space-y-1">
                        <div className="flex justify-between text-[11px] text-[#71717A]">
                          <span>Tilt X</span>
                          <span className="tabular-nums">{state.frame.tiltX}°</span>
                        </div>
                        <input
                          type="range"
                          min={-15}
                          max={15}
                          value={state.frame.tiltX}
                          onChange={(e) =>
                            setState((p) => ({
                              ...p,
                              frame: { ...p.frame, tiltX: Number(e.target.value) },
                            }))
                          }
                          className="w-full"
                        />
                      </label>
                      <label className="block space-y-1">
                        <div className="flex justify-between text-[11px] text-[#71717A]">
                          <span>Tilt Y</span>
                          <span className="tabular-nums">{state.frame.tiltY}°</span>
                        </div>
                        <input
                          type="range"
                          min={-15}
                          max={15}
                          value={state.frame.tiltY}
                          onChange={(e) =>
                            setState((p) => ({
                              ...p,
                              frame: { ...p.frame, tiltY: Number(e.target.value) },
                            }))
                          }
                          className="w-full"
                        />
                      </label>
                    </div>
                  </div>
                )}

                {state.watermark.enabled && (
                  <div className="border-t border-[#E4E4E7] pt-4">
                    <span className="mb-1.5 block text-[11px] font-medium text-[#71717A]">
                      Signature Text
                    </span>
                    <input
                      type="text"
                      placeholder="Made with Kroma"
                      value={state.watermark.text}
                      onChange={(e) =>
                        setState((p) => ({
                          ...p,
                          watermark: { ...p.watermark, text: e.target.value },
                        }))
                      }
                      className="w-full rounded-xl border border-[#E4E4E7] bg-white px-3 py-1.5 text-xs text-[#18181B] focus:border-[#18181B] focus:outline-none"
                    />
                  </div>
                )}

                {state.overlay.enabled && (
                  <div className="space-y-2 border-t border-[#E4E4E7] pt-4">
                    <div className="grid grid-cols-2 rounded-xl border border-[#E4E4E7] bg-[#F1F1F4] p-0.5">
                      {(['top', 'bottom'] as const).map((pos) => (
                        <button
                          key={pos}
                          type="button"
                          onClick={() =>
                            setState((p) => ({
                              ...p,
                              overlay: { ...p.overlay, position: pos },
                            }))
                          }
                          className={`rounded-lg py-1 text-xs capitalize transition ${
                            state.overlay.position === pos
                              ? 'bg-white text-[#18181B] shadow-sm'
                              : 'text-[#71717A]'
                          }`}
                        >
                          {pos}
                        </button>
                      ))}
                    </div>
                    <input
                      type="text"
                      placeholder="Title"
                      value={state.overlay.title}
                      onChange={(e) =>
                        setState((p) => ({
                          ...p,
                          overlay: { ...p.overlay, title: e.target.value },
                        }))
                      }
                      className="w-full rounded-xl border border-[#E4E4E7] bg-white px-3 py-1.5 text-xs text-[#18181B] focus:border-[#18181B] focus:outline-none"
                    />
                    <input
                      type="text"
                      placeholder="Subtitle"
                      value={state.overlay.subtitle}
                      onChange={(e) =>
                        setState((p) => ({
                          ...p,
                          overlay: { ...p.overlay, subtitle: e.target.value },
                        }))
                      }
                      className="w-full rounded-xl border border-[#E4E4E7] bg-white px-3 py-1.5 text-xs text-[#18181B] focus:border-[#18181B] focus:outline-none"
                    />
                    <input
                      type="text"
                      placeholder="Badge (e.g. v1.0)"
                      value={state.overlay.badge}
                      onChange={(e) =>
                        setState((p) => ({
                          ...p,
                          overlay: { ...p.overlay, badge: e.target.value },
                        }))
                      }
                      className="w-full rounded-xl border border-[#E4E4E7] bg-white px-3 py-1.5 text-xs text-[#18181B] focus:border-[#18181B] focus:outline-none"
                    />
                  </div>
                )}

                {savedPresets.length > 0 && (
                  <div className="space-y-2 border-t border-[#E4E4E7] pt-4">
                    <span className="block text-[11px] font-medium text-[#71717A]">
                      Saved Presets ({savedPresets.length})
                    </span>
                    <div className="space-y-1">
                      {savedPresets.map((preset) => (
                        <div
                          key={preset.id}
                          className="flex items-center justify-between rounded-xl border border-[#E4E4E7] bg-white px-3 py-1.5 text-xs"
                        >
                          <button
                            type="button"
                            onClick={() =>
                              setState((p) => ({
                                ...p,
                                ...preset.state,
                                frame: { ...INITIAL_STUDIO_STATE.frame, ...preset.state.frame },
                                overlay: { ...INITIAL_STUDIO_STATE.overlay, ...preset.state.overlay },
                                watermark: {
                                  ...INITIAL_STUDIO_STATE.watermark,
                                  ...preset.state.watermark,
                                },
                              }))
                            }
                            className="truncate text-left font-medium text-[#18181B] hover:underline"
                          >
                            {preset.name}
                          </button>
                          <button
                            type="button"
                            onClick={() => setSavedPresets(deletePreset(preset.id))}
                            className="ml-2 text-[#A1A1AA] hover:text-rose-500"
                            title="Delete preset"
                          >
                            <Trash2 className="h-3 w-3" />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}

            {activeTab === 'background' && (
              <MeshGradientEditor
                config={state.background}
                onChange={(background) => setState((p) => ({ ...p, background }))}
              />
            )}

            {activeTab === 'canvas' && (
              <div className="space-y-4">
                <div>
                  <span className="mb-2 block text-[13px] font-semibold tracking-tight text-[#18181B]">
                    Size Presets
                  </span>
                  <div className="space-y-1.5">
                    {CANVAS_PRESETS.map((preset) => (
                      <button
                        key={preset.presetId}
                        type="button"
                        onClick={() =>
                          setState((p) => ({
                            ...p,
                            canvas: {
                              presetId: preset.presetId,
                              width: preset.width,
                              height: preset.height,
                            },
                            ...(preset.presetId === '16:9'
                              ? {
                                  frame: {
                                    ...p.frame,
                                    padding: 36,
                                    paddingX: 62,
                                    paddingY: 34,
                                    linkPadding: false,
                                  },
                                }
                              : {}),
                          }))
                        }
                        className={`flex w-full items-center justify-between rounded-2xl border px-3.5 py-2.5 text-xs font-medium transition active:scale-[0.99] ${
                          state.canvas.presetId === preset.presetId
                            ? 'border-[#18181B]/25 bg-[#F1F1F4] text-[#18181B] ring-1 ring-black/8'
                            : 'border-[#E4E4E7] bg-white text-[#3F3F46] hover:border-[#D4D4D8]'
                        }`}
                      >
                        <span>{preset.label}</span>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2.5 rounded-2xl border border-[#E4E4E7] bg-white p-3.5 shadow-[0_2px_10px_rgba(20,18,14,0.04)]">
                  <label className="block space-y-1">
                    <span className="text-[11px] font-medium text-[#71717A]">Width (px)</span>
                    <input
                      type="number"
                      min={320}
                      max={3840}
                      value={state.canvas.width}
                      onChange={(e) =>
                        setState((p) => ({
                          ...p,
                          canvas: {
                            ...p.canvas,
                            presetId: 'custom',
                            width: Math.max(320, Number(e.target.value) || 320),
                          },
                        }))
                      }
                      className="w-full rounded-xl border border-[#E4E4E7] bg-[#F4F4F6] px-2.5 py-1.5 text-xs text-[#18181B] tabular-nums focus:outline-none"
                    />
                  </label>
                  <label className="block space-y-1">
                    <span className="text-[11px] font-medium text-[#71717A]">Height (px)</span>
                    <input
                      type="number"
                      min={240}
                      max={3840}
                      value={state.canvas.height}
                      onChange={(e) =>
                        setState((p) => ({
                          ...p,
                          canvas: {
                            ...p.canvas,
                            presetId: 'custom',
                            height: Math.max(240, Number(e.target.value) || 240),
                          },
                        }))
                      }
                      className="w-full rounded-xl border border-[#E4E4E7] bg-[#F4F4F6] px-2.5 py-1.5 text-xs text-[#18181B] tabular-nums focus:outline-none"
                    />
                  </label>
                </div>

                <div className="rounded-2xl border border-[#E4E4E7] bg-white p-3.5 shadow-[0_2px_10px_rgba(20,18,14,0.04)]">
                  <span className="mb-2 block text-[11px] font-medium text-[#71717A]">
                    Export Scale
                  </span>
                  <div className="grid grid-cols-2 gap-1.5 rounded-xl bg-[#F1F1F4] p-1">
                    {([1, 2] as const).map((scale) => (
                      <button
                        key={scale}
                        type="button"
                        onClick={() => setState((p) => ({ ...p, exportScale: scale }))}
                        className={`rounded-lg py-1.5 text-xs font-medium transition ${
                          state.exportScale === scale
                            ? 'bg-white text-[#18181B] shadow-sm'
                            : 'text-[#52525B] hover:text-[#18181B]'
                        }`}
                      >
                        {scale}× ({state.canvas.width * scale}×{state.canvas.height * scale})
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {(activeTab === 'image' || activeTab === 'code') && (
              <div className="mb-4 grid grid-cols-2 gap-1 rounded-xl border border-[#E4E4E7] bg-[#F1F1F4] p-1">
                <button
                  type="button"
                  onClick={() => {
                    setState((p) => ({ ...p, inputMode: 'image' }));
                    setActiveTab('image');
                  }}
                  className={`flex items-center justify-center gap-1.5 rounded-lg py-1.5 text-xs font-medium transition ${
                    state.inputMode === 'image'
                      ? 'bg-white text-[#18181B] shadow-[0_1px_4px_rgba(20,18,14,0.06)]'
                      : 'text-[#71717A] hover:text-[#18181B]'
                  }`}
                >
                  <ImageIcon className="h-3.5 w-3.5" />
                  <span>Screenshot</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setState((p) => ({ ...p, inputMode: 'code' }));
                    setActiveTab('code');
                  }}
                  className={`flex items-center justify-center gap-1.5 rounded-lg py-1.5 text-xs font-medium transition ${
                    state.inputMode === 'code'
                      ? 'bg-white text-[#18181B] shadow-[0_1px_4px_rgba(20,18,14,0.06)]'
                      : 'text-[#71717A] hover:text-[#18181B]'
                  }`}
                >
                  <Code2 className="h-3.5 w-3.5" />
                  <span>Code</span>
                </button>
              </div>
            )}

            {activeTab === 'image' && (
              <div className="space-y-4">
                <div className="space-y-2 rounded-2xl border border-[#E4E4E7] bg-white p-3.5 shadow-[0_2px_10px_rgba(20,18,14,0.04)]">
                  <span className="flex items-center gap-1.5 text-[11px] font-medium text-[#27272A]">
                    <Globe className="h-3.5 w-3.5 text-[#18181B]" /> Auto-Capture URL
                  </span>
                  <div className="flex gap-1.5">
                    <input
                      type="text"
                      placeholder="https://example.com"
                      value={captureUrl}
                      onChange={(e) => setCaptureUrl(e.target.value)}
                      onKeyDown={(e) => e.key === 'Enter' && handleCaptureUrl()}
                      className="min-w-0 flex-1 rounded-xl border border-[#E4E4E7] bg-[#F4F4F6] px-2.5 py-1.5 text-xs text-[#18181B] focus:outline-none"
                    />
                    <button
                      type="button"
                      disabled={capturing}
                      onClick={() => handleCaptureUrl(false)}
                      className="inline-flex items-center justify-center rounded-xl bg-[#18181B] px-3 py-1.5 text-xs font-medium text-white hover:bg-[#2A2926] disabled:opacity-50"
                    >
                      {capturing && !forceRefreshing ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : 'Go'}
                    </button>
                    <button
                      type="button"
                      disabled={!captureUrl.trim() || capturing}
                      onClick={() => handleCaptureUrl(true)}
                      title="Force fresh capture (bypass cache)"
                      className="inline-flex items-center justify-center rounded-xl border border-[#E4E4E7] bg-white px-2.5 py-1.5 text-[#52525B] transition hover:border-[#D4D4D8] hover:text-[#18181B] disabled:opacity-50"
                    >
                      <RotateCw className={`h-3.5 w-3.5 ${capturing && forceRefreshing ? 'animate-spin' : ''}`} />
                    </button>
                  </div>
                  {captureError && (
                    <p className="text-[10.5px] text-rose-600">{captureError}</p>
                  )}
                </div>

                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-2xl border border-[#E4E4E7] bg-white px-3 py-2 text-xs font-medium text-[#18181B] shadow-[0_2px_8px_rgba(20,18,14,0.04)] hover:border-[#D4D4D8]"
                  >
                    <Upload className="h-3.5 w-3.5" /> {state.imageUrl ? 'Replace' : 'Upload'}
                  </button>
                  {state.imageUrl && (
                    <button
                      type="button"
                      onClick={() => setState((p) => ({ ...p, imageUrl: null }))}
                      className="inline-flex items-center justify-center gap-1 rounded-2xl border border-[#E4E4E7] bg-white px-3 py-2 text-xs font-medium text-rose-600 shadow-[0_2px_8px_rgba(20,18,14,0.04)] hover:border-rose-200"
                      title="Remove image"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  )}
                </div>

                <div className="space-y-3 rounded-2xl border border-[#E4E4E7] bg-white p-3.5 shadow-[0_2px_10px_rgba(20,18,14,0.04)]">
                  <div>
                    <span className="mb-1.5 block text-[11px] font-medium text-[#71717A]">
                      Fit Mode
                    </span>
                    <div className="grid grid-cols-2 rounded-xl bg-[#F1F1F4] p-0.5">
                      {(['cover', 'contain'] as const).map((fit) => (
                        <button
                          key={fit}
                          type="button"
                          onClick={() => setState((p) => ({ ...p, imageObjectFit: fit }))}
                          className={`rounded-lg py-1 text-xs capitalize transition ${
                            state.imageObjectFit === fit
                              ? 'bg-white text-[#18181B] shadow-sm'
                              : 'text-[#71717A]'
                          }`}
                        >
                          {fit}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        setState((p) => ({
                          ...p,
                          imageEdit: {
                            ...p.imageEdit,
                            rotation: (p.imageEdit.rotation + 90) % 360,
                          },
                        }))
                      }
                      className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#E4E4E7] bg-[#F4F4F6] py-1.5 text-xs font-medium text-[#18181B] hover:bg-[#F1F1F4]"
                    >
                      <RotateCw className="h-3.5 w-3.5" /> Rotate 90°
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setState((p) => ({
                          ...p,
                          imageEdit: { ...p.imageEdit, flipX: !p.imageEdit.flipX },
                        }))
                      }
                      className={`inline-flex items-center justify-center gap-1.5 rounded-xl border py-1.5 text-xs font-medium transition ${
                        state.imageEdit.flipX
                          ? 'border-[#18181B]/25 bg-[#F1F1F4] text-[#18181B] ring-1 ring-black/8'
                          : 'border-[#E4E4E7] bg-[#F4F4F6] text-[#18181B] hover:bg-[#F1F1F4]'
                      }`}
                    >
                      <FlipHorizontal className="h-3.5 w-3.5" /> Flip X
                    </button>
                  </div>

                  <label className="block space-y-1">
                    <div className="flex justify-between text-[11px] text-[#71717A]">
                      <span>Zoom</span>
                      <span className="tabular-nums">{state.imageEdit.scale.toFixed(2)}×</span>
                    </div>
                    <input
                      type="range"
                      min={1}
                      max={2.5}
                      step={0.05}
                      value={state.imageEdit.scale}
                      onChange={(e) =>
                        setState((p) => ({
                          ...p,
                          imageEdit: { ...p.imageEdit, scale: Number(e.target.value) },
                        }))
                      }
                      className="w-full"
                    />
                  </label>

                  <div className="grid grid-cols-2 gap-2.5">
                    <label className="block space-y-1">
                      <div className="flex justify-between text-[11px] text-[#71717A]">
                        <span>Pos X</span>
                        <span className="tabular-nums">{state.imageEdit.posX}%</span>
                      </div>
                      <input
                        type="range"
                        min={0}
                        max={100}
                        value={state.imageEdit.posX}
                        onChange={(e) =>
                          setState((p) => ({
                            ...p,
                            imageEdit: { ...p.imageEdit, posX: Number(e.target.value) },
                          }))
                        }
                        className="w-full"
                      />
                    </label>
                    <label className="block space-y-1">
                      <div className="flex justify-between text-[11px] text-[#71717A]">
                        <span>Pos Y</span>
                        <span className="tabular-nums">{state.imageEdit.posY}%</span>
                      </div>
                      <input
                        type="range"
                        min={0}
                        max={100}
                        value={state.imageEdit.posY}
                        onChange={(e) =>
                          setState((p) => ({
                            ...p,
                            imageEdit: { ...p.imageEdit, posY: Number(e.target.value) },
                          }))
                        }
                        className="w-full"
                      />
                    </label>
                  </div>

                  <label className="block space-y-1">
                    <div className="flex justify-between text-[11px] text-[#71717A]">
                      <span>Brightness</span>
                      <span className="tabular-nums">{state.imageEdit.brightness}%</span>
                    </div>
                    <input
                      type="range"
                      min={50}
                      max={150}
                      value={state.imageEdit.brightness}
                      onChange={(e) =>
                        setState((p) => ({
                          ...p,
                          imageEdit: { ...p.imageEdit, brightness: Number(e.target.value) },
                        }))
                      }
                      className="w-full"
                    />
                  </label>

                  <label className="block space-y-1">
                    <div className="flex justify-between text-[11px] text-[#71717A]">
                      <span>Contrast</span>
                      <span className="tabular-nums">{state.imageEdit.contrast}%</span>
                    </div>
                    <input
                      type="range"
                      min={50}
                      max={150}
                      value={state.imageEdit.contrast}
                      onChange={(e) =>
                        setState((p) => ({
                          ...p,
                          imageEdit: { ...p.imageEdit, contrast: Number(e.target.value) },
                        }))
                      }
                      className="w-full"
                    />
                  </label>

                  <label className="block space-y-1">
                    <div className="flex justify-between text-[11px] text-[#71717A]">
                      <span>Saturation</span>
                      <span className="tabular-nums">{state.imageEdit.saturation}%</span>
                    </div>
                    <input
                      type="range"
                      min={0}
                      max={200}
                      value={state.imageEdit.saturation}
                      onChange={(e) =>
                        setState((p) => ({
                          ...p,
                          imageEdit: { ...p.imageEdit, saturation: Number(e.target.value) },
                        }))
                      }
                      className="w-full"
                    />
                  </label>

                  <button
                    type="button"
                    onClick={() =>
                      setState((p) => ({
                        ...p,
                        imageObjectFit: 'cover',
                        imageEdit: INITIAL_STUDIO_STATE.imageEdit,
                      }))
                    }
                    className="w-full rounded-xl border border-[#E4E4E7] bg-[#F4F4F6] py-1.5 text-xs font-medium text-[#27272A] hover:bg-[#F1F1F4]"
                  >
                    Reset Adjustments
                  </button>
                </div>
              </div>
            )}

            {activeTab === 'code' && (
              <div className="space-y-3.5 rounded-2xl border border-[#E4E4E7] bg-white p-3.5 shadow-[0_2px_10px_rgba(20,18,14,0.04)]">
                <div className="grid grid-cols-2 gap-2">
                  <div className="space-y-1">
                    <span className="block text-[11px] font-medium text-[#71717A]">Language</span>
                    <SelectMenu
                      value={state.code.language}
                      options={[
                        { value: 'typescript', label: 'TypeScript' },
                        { value: 'javascript', label: 'JavaScript' },
                        { value: 'tsx', label: 'TSX' },
                        { value: 'python', label: 'Python' },
                        { value: 'bash', label: 'Bash' },
                        { value: 'json', label: 'JSON' },
                        { value: 'css', label: 'CSS' },
                      ]}
                      onChange={(language) =>
                        setState((p) => ({
                          ...p,
                          inputMode: 'code',
                          code: { ...p.code, language },
                        }))
                      }
                    />
                  </div>
                  <div className="space-y-1">
                    <span className="block text-[11px] font-medium text-[#71717A]">Theme</span>
                    <SelectMenu
                      value={state.code.theme}
                      options={[
                        { value: 'tokyo-night', label: 'Tokyo Night' },
                        { value: 'dark-plus', label: 'VS Code Dark+' },
                        { value: 'light-plus', label: 'VS Code Light+' },
                        { value: 'github-dark', label: 'GitHub Dark' },
                        { value: 'github-light', label: 'GitHub Light' },
                        { value: 'vitesse-dark', label: 'Vitesse Dark' },
                        { value: 'one-dark-pro', label: 'One Dark Pro' },
                        { value: 'dracula', label: 'Dracula' },
                        { value: 'catppuccin-mocha', label: 'Catppuccin Mocha' },
                        { value: 'catppuccin-latte', label: 'Catppuccin Latte' },
                        { value: 'nord', label: 'Nord' },
                        { value: 'monokai', label: 'Monokai' },
                        { value: 'rose-pine', label: 'Rosé Pine' },
                      ]}
                      onChange={(theme) =>
                        setState((p) => ({
                          ...p,
                          inputMode: 'code',
                          code: { ...p.code, theme },
                        }))
                      }
                    />
                  </div>
                </div>

                <label className="block space-y-1">
                  <div className="flex justify-between text-[11px] text-[#71717A]">
                    <span>Font Size</span>
                    <span className="tabular-nums">{state.code.fontSize}px</span>
                  </div>
                  <input
                    type="range"
                    min={11}
                    max={22}
                    value={state.code.fontSize}
                    onChange={(e) =>
                      setState((p) => ({
                        ...p,
                        code: { ...p.code, fontSize: Number(e.target.value) },
                      }))
                    }
                    className="w-full"
                  />
                </label>

                <label className="block space-y-1">
                  <span className="text-[11px] font-medium text-[#71717A]">Code</span>
                  <textarea
                    rows={12}
                    value={state.code.code}
                    onChange={(e) =>
                      setState((p) => ({
                        ...p,
                        inputMode: 'code',
                        code: { ...p.code, code: e.target.value },
                      }))
                    }
                    className="w-full rounded-xl border border-[#E4E4E7] bg-[#F4F4F6] p-2.5 font-mono text-xs text-[#18181B] focus:border-[#18181B] focus:outline-none"
                  />
                </label>
              </div>
            )}
          </div>
        </aside>
      </div>

      {presetModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/25 p-4 backdrop-blur-[2px]"
          onClick={() => setPresetModalOpen(false)}
        >
          <form
            onSubmit={confirmSavePreset}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-sm rounded-2xl border border-[#E4E4E7] bg-white p-5 shadow-[0_16px_40px_rgba(0,0,0,0.12)]"
          >
            <h3 className="text-sm font-semibold text-zinc-950">Save as Preset</h3>
            <p className="mt-1 text-xs text-zinc-500">
              Save your current frame, mesh gradient, and canvas settings locally.
            </p>
            <input
              type="text"
              autoFocus
              value={presetNameInput}
              onChange={(e) => setPresetNameInput(e.target.value)}
              placeholder="Preset name"
              className="mt-3.5 w-full rounded-xl border border-[#E4E4E7] bg-[#FAFAFB] px-3 py-2 text-xs text-zinc-950 focus:border-zinc-950 focus:bg-white focus:outline-none"
            />
            <div className="mt-4 flex items-center justify-end gap-2">
              <button
                type="button"
                onClick={() => setPresetModalOpen(false)}
                className="rounded-xl border border-[#E4E4E7] bg-white px-3.5 py-1.5 text-xs font-medium text-zinc-600 transition hover:bg-zinc-50"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="rounded-xl bg-zinc-950 px-4 py-1.5 text-xs font-semibold text-white transition hover:bg-zinc-800 active:scale-[0.98]"
              >
                Save Preset
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
