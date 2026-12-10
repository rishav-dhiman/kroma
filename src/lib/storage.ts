import { StudioState } from '@/types/frame';

const STORAGE_KEY = 'frame-studio-presets-v1';
const WATERMARK_PREFERENCE_KEY = 'frame-studio-watermark-enabled-v1';

export function loadWatermarkPreference(): boolean | null {
  if (typeof window === 'undefined') return null;
  try {
    const preference = localStorage.getItem(WATERMARK_PREFERENCE_KEY);
    if (preference === 'true') return true;
    if (preference === 'false') return false;
    return null;
  } catch (error) {
    console.error('Unable to load the signature preference:', error);
    return null;
  }
}

export function saveWatermarkPreference(enabled: boolean): void {
  try {
    localStorage.setItem(WATERMARK_PREFERENCE_KEY, String(enabled));
  } catch (error) {
    console.error('Unable to save the signature preference:', error);
  }
}

export function clearWatermarkPreference(): void {
  try {
    localStorage.removeItem(WATERMARK_PREFERENCE_KEY);
  } catch (error) {
    console.error('Unable to reset the signature preference:', error);
  }
}

export interface SavedPreset {
  id: string;
  name: string;
  createdAt: number;
  state: Omit<StudioState, 'imageUrl'>;
}

export function loadSavedPresets(): SavedPreset[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as SavedPreset[]) : [];
  } catch {
    return [];
  }
}

export function savePreset(name: string, state: StudioState): SavedPreset[] {
  const { imageUrl: _omit, ...rest } = state;
  void _omit;
  const presets = loadSavedPresets();
  const next: SavedPreset[] = [
    { id: `p-${Date.now()}`, name: name.trim() || 'Untitled Preset', createdAt: Date.now(), state: rest },
    ...presets,
  ].slice(0, 20);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  return next;
}

export function deletePreset(id: string): SavedPreset[] {
  const next = loadSavedPresets().filter((p) => p.id !== id);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  return next;
}

export function encodePresetToHash(state: StudioState): string {
  const { imageUrl: _omit, ...rest } = state;
  void _omit;
  const json = JSON.stringify(rest);
  const bytes = new TextEncoder().encode(json);
  let bin = '';
  bytes.forEach((b) => {
    bin += String.fromCharCode(b);
  });
  return `#preset=${btoa(bin)}`;
}

export function decodePresetFromHash(hash: string): Partial<StudioState> | null {
  if (!hash.startsWith('#preset=')) return null;
  try {
    const b64 = hash.slice('#preset='.length);
    const bin = atob(b64);
    const bytes = Uint8Array.from(bin, (c) => c.charCodeAt(0));
    const json = new TextDecoder().decode(bytes);
    return JSON.parse(json) as Partial<StudioState>;
  } catch {
    return null;
  }
}
