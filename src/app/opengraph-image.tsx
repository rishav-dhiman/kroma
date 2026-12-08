import { ImageResponse } from 'next/og';

export const alt = 'Kroma — Screenshot & Code Frame Studio';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '64px 72px',
          background: '#FAFAFB',
          color: '#09090B',
          fontFamily: 'system-ui, -apple-system, sans-serif',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
          <div
            style={{
              width: '40px',
              height: '40px',
              borderRadius: '10px',
              background: '#18181B',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#FFFFFF',
              fontSize: '20px',
              fontWeight: 700,
            }}
          >
            K
          </div>
          <span style={{ fontSize: '28px', fontWeight: 700, letterSpacing: '-0.04em' }}>
            kroma.
          </span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              fontSize: '60px',
              fontWeight: 700,
              lineHeight: 1.08,
              letterSpacing: '-0.04em',
            }}
          >
            <span>Everything you need.</span>
            <span>Right in your browser.</span>
          </div>
          <div style={{ fontSize: '24px', color: '#52525B' }}>
            Images &amp; Code · 100% Client-Side · No sign-up, no install
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            borderTop: '1px solid #E4E4E7',
            paddingTop: '24px',
            fontSize: '18px',
            color: '#71717A',
          }}
        >
          <span>Browser · Terminal · Code Editor · Laptop · Phone</span>
          <span style={{ color: '#09090B', fontWeight: 600 }}>kroma.studio</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
