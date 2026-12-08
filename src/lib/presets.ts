import { CanvasSize, MeshBackgroundConfig, StudioState } from '@/types/frame';

export interface BackgroundPreset {
  id: string;
  name: string;
  config: Omit<MeshBackgroundConfig, 'presetId'>;
}

export const BACKGROUND_PRESETS: BackgroundPreset[] = [
  {
    id: 'stripe-mesh',
    name: 'Stripe Mesh',
    config: {
      nodes: [
        { id: 'n1', x: 15, y: 20, color: '#ff6b6b', size: 46 },
        { id: 'n2', x: 82, y: 18, color: '#a855f7', size: 48 },
        { id: 'n3', x: 24, y: 82, color: '#3b82f6', size: 46 },
        { id: 'n4', x: 80, y: 84, color: '#06b6d4', size: 46 },
      ],
      baseFrom: '#6d28d9',
      baseTo: '#0284c7',
      baseAngle: 135,
      blur: 72,
      saturation: 1.32,
    },
  },
  {
    id: 'macos-sonoma',
    name: 'macOS Sonoma',
    config: {
      nodes: [
        { id: 'n1', x: 18, y: 22, color: '#f97316', size: 46 },
        { id: 'n2', x: 80, y: 24, color: '#ec4899', size: 46 },
        { id: 'n3', x: 25, y: 82, color: '#6366f1', size: 48 },
        { id: 'n4', x: 82, y: 80, color: '#38bdf8', size: 46 },
      ],
      baseFrom: '#be185d',
      baseTo: '#1d4ed8',
      baseAngle: 135,
      blur: 72,
      saturation: 1.32,
    },
  },
  {
    id: 'raycast-crimson',
    name: 'Raycast',
    config: {
      nodes: [
        { id: 'n1', x: 20, y: 24, color: '#ff6363', size: 46 },
        { id: 'n2', x: 82, y: 22, color: '#fb923c', size: 44 },
        { id: 'n3', x: 52, y: 82, color: '#f43f5e', size: 48 },
        { id: 'n4', x: 18, y: 84, color: '#9f1239', size: 44 },
      ],
      baseFrom: '#881337',
      baseTo: '#18181b',
      baseAngle: 135,
      blur: 70,
      saturation: 1.3,
    },
  },
  {
    id: 'hypercolor-ocean',
    name: 'Hypercolor',
    config: {
      nodes: [
        { id: 'n1', x: 18, y: 20, color: '#22d3ee', size: 48 },
        { id: 'n2', x: 82, y: 26, color: '#3b82f6', size: 46 },
        { id: 'n3', x: 22, y: 82, color: '#34d399', size: 46 },
        { id: 'n4', x: 80, y: 82, color: '#818cf8', size: 46 },
      ],
      baseFrom: '#0284c7',
      baseTo: '#4f46e5',
      baseAngle: 135,
      blur: 72,
      saturation: 1.34,
    },
  },
  {
    id: 'linear-dusk',
    name: 'Linear Dusk',
    config: {
      nodes: [
        { id: 'n1', x: 20, y: 22, color: '#818cf8', size: 46 },
        { id: 'n2', x: 82, y: 24, color: '#c084fc', size: 46 },
        { id: 'n3', x: 52, y: 84, color: '#38bdf8', size: 46 },
        { id: 'n4', x: 18, y: 80, color: '#4f46e5', size: 44 },
      ],
      baseFrom: '#312e81',
      baseTo: '#0f172a',
      baseAngle: 135,
      blur: 74,
      saturation: 1.28,
    },
  },
  {
    id: 'vercel-prism',
    name: 'Vercel Prism',
    config: {
      nodes: [
        { id: 'n1', x: 18, y: 22, color: '#00d2ff', size: 46 },
        { id: 'n2', x: 82, y: 22, color: '#7c3aed', size: 48 },
        { id: 'n3', x: 22, y: 82, color: '#f472b6', size: 46 },
        { id: 'n4', x: 82, y: 82, color: '#fbbf24', size: 42 },
      ],
      baseFrom: '#4c1d95',
      baseTo: '#0c4a6e',
      baseAngle: 135,
      blur: 70,
      saturation: 1.35,
    },
  },
  {
    id: 'apple-sequoia',
    name: 'Sequoia',
    config: {
      nodes: [
        { id: 'n1', x: 18, y: 20, color: '#fb923c', size: 46 },
        { id: 'n2', x: 82, y: 24, color: '#f59e0b', size: 44 },
        { id: 'n3', x: 24, y: 82, color: '#ec4899', size: 46 },
        { id: 'n4', x: 80, y: 80, color: '#8b5cf6', size: 46 },
      ],
      baseFrom: '#9a3412',
      baseTo: '#581c87',
      baseAngle: 140,
      blur: 72,
      saturation: 1.32,
    },
  },
  {
    id: 'figma-candy',
    name: 'Figma Candy',
    config: {
      nodes: [
        { id: 'n1', x: 18, y: 22, color: '#ff5f6d', size: 46 },
        { id: 'n2', x: 82, y: 22, color: '#ffc371', size: 46 },
        { id: 'n3', x: 20, y: 82, color: '#a855f7', size: 46 },
        { id: 'n4', x: 80, y: 82, color: '#38bdf8', size: 46 },
      ],
      baseFrom: '#be123c',
      baseTo: '#7c3aed',
      baseAngle: 135,
      blur: 70,
      saturation: 1.34,
    },
  },
  {
    id: 'emerald-aurora',
    name: 'Aurora',
    config: {
      nodes: [
        { id: 'n1', x: 18, y: 22, color: '#10b981', size: 46 },
        { id: 'n2', x: 82, y: 24, color: '#34d399', size: 46 },
        { id: 'n3', x: 24, y: 82, color: '#06b6d4', size: 48 },
        { id: 'n4', x: 80, y: 82, color: '#3b82f6', size: 46 },
      ],
      baseFrom: '#047857',
      baseTo: '#0369a1',
      baseAngle: 135,
      blur: 72,
      saturation: 1.32,
    },
  },
  {
    id: 'cotton-candy',
    name: 'Cotton Candy',
    config: {
      nodes: [
        { id: 'n1', x: 18, y: 22, color: '#f9a8d4', size: 48 },
        { id: 'n2', x: 82, y: 22, color: '#c084fc', size: 46 },
        { id: 'n3', x: 22, y: 82, color: '#60a5fa', size: 48 },
        { id: 'n4', x: 80, y: 82, color: '#67e8f9', size: 46 },
      ],
      baseFrom: '#db2777',
      baseTo: '#2563eb',
      baseAngle: 135,
      blur: 72,
      saturation: 1.3,
    },
  },
  {
    id: 'solar-flare',
    name: 'Solar Flare',
    config: {
      nodes: [
        { id: 'n1', x: 18, y: 20, color: '#facc15', size: 46 },
        { id: 'n2', x: 82, y: 24, color: '#fb923c', size: 46 },
        { id: 'n3', x: 22, y: 82, color: '#ef4444', size: 46 },
        { id: 'n4', x: 80, y: 82, color: '#db2777', size: 46 },
      ],
      baseFrom: '#ea580c',
      baseTo: '#9f1239',
      baseAngle: 135,
      blur: 70,
      saturation: 1.35,
    },
  },
  {
    id: 'obsidian-frost',
    name: 'Obsidian Frost',
    config: {
      nodes: [
        { id: 'n1', x: 18, y: 22, color: '#64748b', size: 48 },
        { id: 'n2', x: 82, y: 24, color: '#94a3b8', size: 46 },
        { id: 'n3', x: 24, y: 82, color: '#38bdf8', size: 44 },
        { id: 'n4', x: 80, y: 82, color: '#334155', size: 48 },
      ],
      baseFrom: '#1e293b',
      baseTo: '#09090b',
      baseAngle: 135,
      blur: 76,
      saturation: 1.15,
    },
  },
  {
    id: 'amber-violet',
    name: 'Amber Violet',
    config: {
      nodes: [
        { id: 'n1', x: 18, y: 26, color: '#f59e0b', size: 36 },
        { id: 'n2', x: 83, y: 20, color: '#8b5cf6', size: 38 },
        { id: 'n3', x: 58, y: 92, color: '#0ea5e9', size: 40 },
      ],
      baseFrom: '#2a1247',
      baseTo: '#0d0814',
      baseAngle: 135,
      blur: 72,
      saturation: 1.24,
    },
  },
  {
    id: 'violet-sky',
    name: 'Violet Sky',
    config: {
      nodes: [
        { id: 'n1', x: 22, y: 22, color: '#8b5cf6', size: 36 },
        { id: 'n2', x: 82, y: 35, color: '#4f7cff', size: 38 },
        { id: 'n3', x: 48, y: 96, color: '#38bdf8', size: 38 },
      ],
      baseFrom: '#1d1446',
      baseTo: '#080912',
      baseAngle: 135,
      blur: 72,
      saturation: 1.24,
    },
  },
  {
    id: 'teal-ember',
    name: 'Teal Ember',
    config: {
      nodes: [
        { id: 'n1', x: 20, y: 30, color: '#14b8a6', size: 36 },
        { id: 'n2', x: 84, y: 22, color: '#7c3aed', size: 38 },
        { id: 'n3', x: 58, y: 96, color: '#fb923c', size: 36 },
      ],
      baseFrom: '#14242a',
      baseTo: '#080b12',
      baseAngle: 135,
      blur: 72,
      saturation: 1.24,
    },
  },
  {
    id: 'emerald-blue',
    name: 'Emerald Blue',
    config: {
      nodes: [
        { id: 'n1', x: 18, y: 24, color: '#10b981', size: 40 },
        { id: 'n2', x: 82, y: 22, color: '#2563eb', size: 42 },
        { id: 'n3', x: 50, y: 88, color: '#06b6d4', size: 40 },
      ],
      baseFrom: '#064e3b',
      baseTo: '#0f172a',
      baseAngle: 135,
      blur: 72,
      saturation: 1.25,
    },
  },
];

export const CANVAS_PRESETS: Array<CanvasSize & { label: string }> = [
  { presetId: '16:9', label: '16:9 Portfolio (1280×720)', width: 1280, height: 720 },
  { presetId: '4:3', label: '4:3 Standard (1600×1200)', width: 1600, height: 1200 },
  { presetId: '1:1', label: '1:1 Social (1080×1080)', width: 1080, height: 1080 },
  { presetId: '9:16', label: '9:16 Story (1080×1920)', width: 1080, height: 1920 },
  { presetId: 'og', label: 'OG Card (1200×630)', width: 1200, height: 630 },
  { presetId: 'x-post', label: 'X / Twitter (1200×675)', width: 1200, height: 675 },
  { presetId: 'linkedin', label: 'LinkedIn (1200×627)', width: 1200, height: 627 },
  { presetId: 'product-hunt', label: 'Product Hunt (1270×760)', width: 1270, height: 760 },
  { presetId: 'github-readme', label: 'GitHub README (1280×640)', width: 1280, height: 640 },
];

export const DEFAULT_CODE_SNIPPET = `export async function renderFrame(
  element: HTMLElement,
  scale: 1 | 2 = 2
): Promise<string> {
  const { toPng } = await import('html-to-image');
  return toPng(element, {
    pixelRatio: scale,
    cacheBust: true,
  });
}`;

export const INITIAL_STUDIO_STATE: StudioState = {
  inputMode: 'code',
  imageUrl: null,
  imageObjectFit: 'cover',
  imageEdit: {
    scale: 1,
    posX: 50,
    posY: 0,
    brightness: 100,
    contrast: 100,
    saturation: 100,
    rotation: 0,
    flipX: false,
  },
  overlay: {
    enabled: false,
    title: 'Introducing Kroma Studio',
    subtitle: 'Wrap screenshots & code in polished frames',
    badge: 'v1.0',
    position: 'top',
  },
  watermark: {
    enabled: false,
    text: 'Made with Kroma',
  },
  code: {
    code: DEFAULT_CODE_SNIPPET,
    language: 'typescript',
    theme: 'tokyo-night',
    showLineNumbers: true,
    fontSize: 15,
  },
  frame: {
    style: 'browser',
    chromeTheme: 'light',
    padding: 36,
    paddingX: 62,
    paddingY: 34,
    linkPadding: false,
    cornerRadius: 16,
    shadowStrength: 'dramatic',
    showTrafficLights: true,
    showLaptopBrowserHeader: false,
    tiltX: 0,
    tiltY: 0,
    tabTitle: 'My App — Product Preview',
    url: 'myapp.example.com',
    filename: 'export.ts',
    terminalTitle: 'zsh — ~/projects/frame-studio',
  },
  background: {
    presetId: 'stripe-mesh',
    ...BACKGROUND_PRESETS[0].config,
  },
  canvas: {
    presetId: '16:9',
    width: 1280,
    height: 720,
  },
  exportScale: 2,
  exportFormat: 'webp',
  exportQuality: 90,
};
