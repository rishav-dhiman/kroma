'use client';

import React, { useRef, useState } from 'react';
import { Check, Plus, Shuffle, Trash2 } from 'lucide-react';
import { MeshBackgroundConfig, MeshNode } from '@/types/frame';
import { BACKGROUND_PRESETS } from '@/lib/presets';
import { buildMeshBackgroundCss } from '@/components/canvas/BackgroundLayer';

interface MeshGradientEditorProps {
  config: MeshBackgroundConfig;
  onChange: (next: MeshBackgroundConfig) => void;
}

export function MeshGradientEditor({ config, onChange }: MeshGradientEditorProps) {
  const padRef = useRef<HTMLDivElement>(null);
  const [selectedId, setSelectedId] = useState<string>(config.nodes[0]?.id ?? '');
  const [draggingId, setDraggingId] = useState<string | null>(null);
  const [showAllPresets, setShowAllPresets] = useState(false);

  const visiblePresets = showAllPresets ? BACKGROUND_PRESETS : BACKGROUND_PRESETS.slice(0, 6);

  const selectedNode = config.nodes.find((n) => n.id === selectedId) ?? config.nodes[0];

  const updateNode = (id: string, patch: Partial<MeshNode>) => {
    onChange({
      ...config,
      presetId: 'custom',
      nodes: config.nodes.map((n) => (n.id === id ? { ...n, ...patch } : n)),
    });
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!draggingId || !padRef.current) return;
    const rect = padRef.current.getBoundingClientRect();
    const x = Math.round(Math.max(0, Math.min(100, ((e.clientX - rect.left) / rect.width) * 100)));
    const y = Math.round(Math.max(0, Math.min(100, ((e.clientY - rect.top) / rect.height) * 100)));
    updateNode(draggingId, { x, y });
  };

  const addNode = () => {
    if (config.nodes.length >= 6) return;
    const id = `n-${Date.now()}`;
    const palette = ['#ec4899', '#38bdf8', '#a855f7', '#22c55e', '#f59e0b'];
    const color = palette[config.nodes.length % palette.length];
    const nextNode: MeshNode = { id, x: 50, y: 50, color, size: 36 };
    onChange({
      ...config,
      presetId: 'custom',
      nodes: [...config.nodes, nextNode],
    });
    setSelectedId(id);
  };

  const removeNode = (id: string) => {
    if (config.nodes.length <= 1) return;
    const remaining = config.nodes.filter((n) => n.id !== id);
    onChange({ ...config, presetId: 'custom', nodes: remaining });
    if (selectedId === id) {
      setSelectedId(remaining[0]?.id ?? '');
    }
  };

  const randomizeMesh = () => {
    const hueBase = Math.floor(Math.random() * 360);
    const hslToHex = (h: number, s: number, l: number) => {
      const a = (s * Math.min(l, 1 - l)) / 100;
      const f = (n: number) => {
        const k = (n + h / 30) % 12;
        const color = l - a * Math.max(Math.min(k - 3, 9 - k, 1), -1);
        return Math.round(255 * color)
          .toString(16)
          .padStart(2, '0');
      };
      return `#${f(0)}${f(8)}${f(4)}`;
    };

    const count = 3 + Math.floor(Math.random() * 2);
    const nodes: MeshNode[] = Array.from({ length: count }, (_, i) => ({
      id: `rnd-${Date.now()}-${i}`,
      x: 15 + Math.floor(Math.random() * 70),
      y: 15 + Math.floor(Math.random() * 70),
      color: hslToHex((hueBase + i * 65) % 360, 82, 0.58),
      size: 32 + Math.floor(Math.random() * 14),
    }));

    onChange({
      ...config,
      presetId: 'custom',
      nodes,
      baseFrom: hslToHex(hueBase, 55, 0.14),
      baseTo: hslToHex((hueBase + 40) % 360, 45, 0.06),
      baseAngle: Math.floor(Math.random() * 360),
    });
    setSelectedId(nodes[0].id);
  };

  return (
    <div className="space-y-4">
      <div>
        <div className="mb-2.5 flex items-center justify-between">
          <span className="text-[13px] font-semibold tracking-tight text-[#18181B]">
            Backdrop Style
          </span>
          <button
            type="button"
            onClick={randomizeMesh}
            className="inline-flex items-center gap-1 rounded-full border border-[#E4E4E7] bg-white px-2.5 py-1 text-[11px] font-medium text-[#52525B] shadow-[0_1px_3px_rgba(20,18,14,0.04)] transition hover:text-[#18181B]"
          >
            <Shuffle className="h-3 w-3" /> Randomize
          </button>
        </div>
        <div className="grid grid-cols-3 gap-2">
          {visiblePresets.map((preset) => {
            const active = config.presetId === preset.id;
            return (
              <button
                key={preset.id}
                type="button"
                onClick={() => {
                  onChange({ presetId: preset.id, ...preset.config });
                  setSelectedId(preset.config.nodes[0]?.id ?? '');
                }}
                className={`group relative rounded-2xl border p-1.5 text-left transition ${
                  active
                    ? 'border-[#18181B] bg-white shadow-[0_2px_10px_rgba(20,18,14,0.06)]'
                    : 'border-[#E4E4E7] bg-white hover:border-[#D4D4D8]'
                }`}
              >
                {active && (
                  <span className="absolute -top-1.5 -right-1.5 z-10 flex h-4.5 w-4.5 items-center justify-center rounded-full bg-[#18181B] text-white shadow">
                    <Check className="h-2.5 w-2.5 stroke-[3]" />
                  </span>
                )}
                <div
                  className="mb-1 h-8 w-full rounded-xl"
                  style={{ background: buildMeshBackgroundCss({ presetId: preset.id, ...preset.config }) }}
                />
                <div className="truncate px-0.5 text-[11px] font-medium text-[#27272A]">
                  {preset.name}
                </div>
              </button>
            );
          })}
        </div>
        {BACKGROUND_PRESETS.length > 6 && (
          <button
            type="button"
            onClick={() => setShowAllPresets((v) => !v)}
            className="mt-2.5 w-full rounded-xl border border-[#E4E4E7] bg-white py-1.5 text-[11px] font-medium text-[#52525B] shadow-[0_1px_3px_rgba(20,18,14,0.03)] transition hover:text-[#18181B]"
          >
            {showAllPresets
              ? 'Show less'
              : `Show all presets (${BACKGROUND_PRESETS.length})`}
          </button>
        )}
      </div>

      <div>
        <div className="mb-2 flex items-center justify-between">
          <span className="text-xs font-medium text-zinc-700">
            Mesh Nodes ({config.nodes.length}/6)
          </span>
          <button
            type="button"
            onClick={addNode}
            disabled={config.nodes.length >= 6}
            className="inline-flex items-center gap-1 rounded-md border border-zinc-200 bg-white px-2 py-1 text-[11px] font-medium text-zinc-700 hover:bg-zinc-100 disabled:opacity-40"
          >
            <Plus className="h-3 w-3" /> Add Node
          </button>
        </div>

        <div
          ref={padRef}
          onPointerMove={handlePointerMove}
          onPointerUp={() => setDraggingId(null)}
          onPointerLeave={() => setDraggingId(null)}
          className="relative h-36 w-full cursor-crosshair overflow-hidden rounded-xl border border-zinc-200 select-none"
          style={{
            background: buildMeshBackgroundCss(config),
          }}
        >
          {config.nodes.map((node) => {
            const isSelected = node.id === selectedNode?.id;
            return (
              <button
                key={node.id}
                type="button"
                onPointerDown={(e) => {
                  e.stopPropagation();
                  e.currentTarget.setPointerCapture(e.pointerId);
                  setSelectedId(node.id);
                  setDraggingId(node.id);
                }}
                style={{
                  left: `${node.x}%`,
                  top: `${node.y}%`,
                  backgroundColor: node.color,
                }}
                className={`absolute h-5 w-5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 shadow-md transition-transform ${
                  isSelected
                    ? 'scale-110 border-white ring-2 ring-black/40'
                    : 'border-white/70 hover:scale-105'
                }`}
                title={`(${node.x}%, ${node.y}%)`}
              />
            );
          })}
        </div>
      </div>

      {selectedNode && (
        <div className="space-y-2.5 rounded-xl border border-zinc-200 bg-white p-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-zinc-700">Selected Node</span>
            <div className="flex items-center gap-2">
              <input
                type="color"
                value={selectedNode.color}
                onChange={(e) => updateNode(selectedNode.id, { color: e.target.value })}
                className="h-6 w-8 cursor-pointer rounded border border-zinc-200 bg-transparent"
              />
              <button
                type="button"
                onClick={() => removeNode(selectedNode.id)}
                disabled={config.nodes.length <= 1}
                className="rounded p-1 text-zinc-400 hover:bg-zinc-100 hover:text-rose-500 disabled:opacity-30"
                title="Remove node"
              >
                <Trash2 className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          <label className="block space-y-1">
            <div className="flex justify-between text-[11px] text-zinc-500">
              <span>Spread</span>
              <span>{selectedNode.size}%</span>
            </div>
            <input
              type="range"
              min={15}
              max={80}
              value={selectedNode.size}
              onChange={(e) => updateNode(selectedNode.id, { size: Number(e.target.value) })}
              className="w-full accent-indigo-500"
            />
          </label>
        </div>
      )}

      <div className="grid grid-cols-2 gap-2.5">
        <label className="block space-y-1">
          <span className="text-[11px] text-zinc-500">Base From</span>
          <div className="flex items-center gap-2 rounded-lg border border-zinc-200 bg-white px-2 py-1">
            <input
              type="color"
              value={config.baseFrom}
              onChange={(e) => onChange({ ...config, presetId: 'custom', baseFrom: e.target.value })}
              className="h-5 w-6 cursor-pointer bg-transparent"
            />
            <span className="font-mono text-[11px] text-zinc-700">{config.baseFrom}</span>
          </div>
        </label>
        <label className="block space-y-1">
          <span className="text-[11px] text-zinc-500">Base To</span>
          <div className="flex items-center gap-2 rounded-lg border border-zinc-200 bg-white px-2 py-1">
            <input
              type="color"
              value={config.baseTo}
              onChange={(e) => onChange({ ...config, presetId: 'custom', baseTo: e.target.value })}
              className="h-5 w-6 cursor-pointer bg-transparent"
            />
            <span className="font-mono text-[11px] text-zinc-700">{config.baseTo}</span>
          </div>
        </label>
      </div>

      <div className="space-y-2">
        <label className="block space-y-1">
          <div className="flex justify-between text-[11px] text-zinc-500">
            <span>Blur</span>
            <span>{config.blur}px</span>
          </div>
          <input
            type="range"
            min={0}
            max={120}
            value={config.blur}
            onChange={(e) => onChange({ ...config, presetId: 'custom', blur: Number(e.target.value) })}
            className="w-full accent-indigo-500"
          />
        </label>

        <label className="block space-y-1">
          <div className="flex justify-between text-[11px] text-zinc-500">
            <span>Saturation</span>
            <span className="tabular-nums">{config.saturation.toFixed(2)}×</span>
          </div>
          <input
            type="range"
            min={0.5}
            max={2}
            step={0.02}
            value={config.saturation}
            onChange={(e) =>
              onChange({ ...config, presetId: 'custom', saturation: Number(e.target.value) })
            }
            className="w-full"
          />
        </label>

        <label className="block space-y-1">
          <div className="flex justify-between text-[11px] text-zinc-500">
            <span>Film Grain</span>
            <span className="tabular-nums">{config.grain ?? 8}%</span>
          </div>
          <input
            type="range"
            min={0}
            max={30}
            step={1}
            value={config.grain ?? 8}
            onChange={(e) =>
              onChange({ ...config, grain: Number(e.target.value) })
            }
            className="w-full"
          />
        </label>
      </div>
    </div>
  );
}
