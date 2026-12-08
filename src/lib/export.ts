import { toBlob, toCanvas } from 'html-to-image';
import { ExportFormat } from '@/types/frame';

export async function exportFrameImage(
  element: HTMLElement,
  options: {
    width: number;
    height: number;
    scale: 1 | 2;
    format: ExportFormat;
    quality: number;
    filename?: string;
  }
): Promise<{ sizeBytes: number }> {
  const canvas = await toCanvas(element, {
    width: options.width,
    height: options.height,
    pixelRatio: options.scale,
    cacheBust: true,
    style: {
      transform: 'none',
      transformOrigin: 'top left',
    },
  });

  const mimeMap: Record<ExportFormat, string> = {
    webp: 'image/webp',
    png: 'image/png',
    jpeg: 'image/jpeg',
  };

  const blob = await new Promise<Blob | null>((resolve) =>
    canvas.toBlob(resolve, mimeMap[options.format], options.quality / 100)
  );

  if (!blob) {
    throw new Error('Failed to encode image');
  }

  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.download =
    options.filename ||
    `kroma-${options.width}x${options.height}-${options.scale}x.${options.format}`;
  link.href = url;
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 5000);

  return { sizeBytes: blob.size };
}

export async function copyFrameToClipboard(
  element: HTMLElement,
  options: { width: number; height: number; scale: 1 | 2 }
): Promise<void> {
  const blob = await toBlob(element, {
    width: options.width,
    height: options.height,
    pixelRatio: options.scale,
    cacheBust: true,
    style: {
      transform: 'none',
      transformOrigin: 'top left',
    },
  });

  if (!blob) {
    throw new Error('Failed to generate PNG blob');
  }

  await navigator.clipboard.write([
    new ClipboardItem({
      'image/png': blob,
    }),
  ]);
}
