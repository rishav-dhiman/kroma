import { NextRequest, NextResponse } from 'next/server';

export const maxDuration = 30;

async function captureWithMicrolink(targetUrl: string, forceFresh = false): Promise<string> {
  // 1. Request the screenshot URL as JSON (avoids redirect socket drops)
  const apiUrl = `https://api.microlink.io/?url=${encodeURIComponent(
    targetUrl
  )}&screenshot=true&meta=false&viewport.width=1440&viewport.height=900&viewport.deviceScaleFactor=2${
    forceFresh ? '&force=true' : ''
  }`;

  const metaRes = await fetch(apiUrl, {
    cache: 'no-store',
    signal: AbortSignal.timeout(forceFresh ? 25000 : 20000),
  });

  if (!metaRes.ok) {
    throw new Error(`Screenshot API returned ${metaRes.status}`);
  }

  const json = (await metaRes.json()) as {
    status?: string;
    data?: { screenshot?: { url?: string } };
  };

  const screenshotUrl = json?.data?.screenshot?.url;
  if (!screenshotUrl) {
    throw new Error('Screenshot URL missing from service response');
  }

  // 2. Download the actual image directly from Microlink's CDN
  const imgRes = await fetch(screenshotUrl, {
    cache: 'no-store',
    signal: AbortSignal.timeout(10000),
  });

  if (!imgRes.ok) {
    throw new Error(`Failed to download screenshot image (${imgRes.status})`);
  }

  const contentType = imgRes.headers.get('content-type') || 'image/png';
  const arrayBuffer = await imgRes.arrayBuffer();
  const base64 = Buffer.from(arrayBuffer).toString('base64');
  return `data:${contentType};base64,${base64}`;
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as { url?: string; force?: boolean };
    const rawUrl = body.url?.trim();
    const forceFresh = Boolean(body.force);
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

    const dataUrl = await captureWithMicrolink(targetUrl, forceFresh);
    return NextResponse.json({ dataUrl, url: targetUrl });
  } catch (err) {
    const cause =
      err instanceof Error && err.cause instanceof Error ? ` (${err.cause.message})` : '';
    const message =
      err instanceof Error ? `${err.message}${cause}` : 'Failed to capture URL';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
