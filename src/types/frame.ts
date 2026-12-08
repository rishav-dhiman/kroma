export type FrameStyle =
  | 'browser'
  | 'terminal'
  | 'code'
  | 'card'
  | 'device-laptop'
  | 'device-phone';

export type InputMode = 'image' | 'code';

export type ChromeTheme = 'light' | 'dark';

export interface MeshNode {
  id: string;
  x: number; // 0-100 (%)
  y: number; // 0-100 (%)
  color: string; // hex
  size: number; // 15-80 (%)
}

export interface MeshBackgroundConfig {
  presetId: string;
  nodes: MeshNode[];
  baseFrom: string;
  baseTo: string;
  baseAngle: number;
  blur: number; // px, default 72
  saturation: number; // 0.5-2.0, default 1.22
  grain?: number; // 0-30 (%)
}

export interface CanvasSize {
  presetId: string;
  width: number;
  height: number;
}

export interface FrameConfig {
  style: FrameStyle;
  chromeTheme: ChromeTheme;
  padding: number; // px (legacy/linked)
  paddingX: number; // px
  paddingY: number; // px
  linkPadding: boolean;
  cornerRadius: number; // px
  shadowStrength: 'none' | 'soft' | 'medium' | 'dramatic';
  showTrafficLights: boolean;
  showLaptopBrowserHeader: boolean;
  tiltX: number; // -15 to 15 deg
  tiltY: number; // -15 to 15 deg
  tabTitle: string;
  url: string;
  filename: string;
  terminalTitle: string;
}

export interface CodeConfig {
  code: string;
  language: string;
  theme:
    | 'tokyo-night'
    | 'dracula'
    | 'catppuccin-mocha'
    | 'catppuccin-latte'
    | 'nord'
    | 'monokai'
    | 'rose-pine'
    | 'dark-plus'
    | 'light-plus'
    | 'github-dark'
    | 'github-light'
    | 'vitesse-dark'
    | 'one-dark-pro';
  showLineNumbers: boolean;
  fontSize: number;
}

export interface ImageEditConfig {
  scale: number; // 1 to 2.5
  posX: number; // 0 to 100 (%)
  posY: number; // 0 to 100 (%)
  brightness: number; // 50 to 150 (%)
  contrast: number; // 50 to 150 (%)
  saturation: number; // 0 to 200 (%)
  rotation: number; // 0, 90, 180, 270
  flipX: boolean;
}

export interface OverlayConfig {
  enabled: boolean;
  title: string;
  subtitle: string;
  badge: string;
  position: 'top' | 'bottom';
}

export type ExportFormat = 'webp' | 'png' | 'jpeg';

export interface WatermarkConfig {
  enabled: boolean;
  text: string;
}

export interface StudioState {
  inputMode: InputMode;
  imageUrl: string | null;
  imageObjectFit: 'cover' | 'contain';
  imageEdit: ImageEditConfig;
  overlay: OverlayConfig;
  watermark: WatermarkConfig;
  code: CodeConfig;
  frame: FrameConfig;
  background: MeshBackgroundConfig;
  canvas: CanvasSize;
  exportScale: 1 | 2;
  exportFormat: ExportFormat;
  exportQuality: number; // 70 to 100
}
