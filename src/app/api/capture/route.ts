import { NextRequest, NextResponse } from 'next/server';

async function captureWithMicrolink(targetUrl: string): Promise<string> {
  const apiUrl = `https://api.microlink.io/?url=${encodeURIComponent(
    targetUrl
  )}&screenshot=true&meta=false&embed=screenshot.url&viewport.width=1440&viewport.height=900&viewport.deviceScaleFactor=2&force=true`;

  const res = await fetch(apiUrl, {
    cache: 'no-store',
    signal: AbortSignal.timeout(15000),
  });
  if (!res.ok) {
    throw new Error(`Screenshot service returned ${res.status}`);
  }
  const contentType = res.headers.get('content-type') || 'image/png';
  const arrayBuffer = await res.arrayBuffer();
  const base64 = Buffer.from(arrayBuffer).toString('base64');
  return `data:${contentType};base64,${base64}`;
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as { url?: string };
    const rawUrl = body.url?.trim();
    if (!rawUrl) {
      return NextResponse.json({ error: 'URL is required' }, { status: 400 });
    }

    const targetUrl = /^https?:\/\//i.test(rawUrl) ? rawUrl : `https://${rawUrl}`;

    // Try local Playwright first (for local dev), then fall back to Microlink in production
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    let playwright: any = null;
    try {
      const dynamicImport = new Function('m', 'return import(m)') as (m: string) => Promise<unknown>;
      playwright = await dynamicImport('playwright');
    } catch {
      playwright = null;
    }

    const chromium = playwright?.chromium ?? playwright?.default?.chromium;
    if (chromium) {
      try {
        const browser = await chromium.launch({ headless: true });
        try {
          const page = await browser.newPage({
            viewport: { width: 1440, height: 900 },
            deviceScaleFactor: 2,
          });
          await page.goto(targetUrl, { waitUntil: 'networkidle', timeout: 15000 });
          await page.waitForTimeout(500);
          const buffer = await page.screenshot({ type: 'png' });
          const base64 = buffer.toString('base64');
          return NextResponse.json({
            dataUrl: `data:image/png;base64,${base64}`,
            url: targetUrl,
          });
        } finally {
          await browser.close();
        }
      } catch {
        // Fall through to Microlink if local Chromium fails
      }
    }

    const dataUrl = await captureWithMicrolink(targetUrl);
    return NextResponse.json({ dataUrl, url: targetUrl });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Failed to capture URL';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
