import { ImageResponse } from 'next/og';

export const alt = 'Kimem MiFi M30S PRO web control API';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';
export const dynamic = 'force-static';

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: 72,
          background: '#0a0a0a',
          color: '#fafafa',
          backgroundImage:
            'linear-gradient(to right, #1a1a1a 1px, transparent 1px), linear-gradient(to bottom, #1a1a1a 1px, transparent 1px)',
          backgroundSize: '60px 60px',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 16, fontSize: 28 }}>
          <div style={{ width: 36, height: 36, border: '3px solid #fafafa' }} />
          MiFi API
        </div>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ fontSize: 76, fontWeight: 700, letterSpacing: -2, lineHeight: 1.05 }}>
            Kimem MiFi M30S PRO
          </div>
          <div style={{ fontSize: 76, fontWeight: 700, letterSpacing: -2, lineHeight: 1.05, color: '#737373' }}>
            web control API
          </div>
        </div>
        <div style={{ display: 'flex', gap: 24, fontSize: 24, color: '#a3a3a3' }}>
          <span>GET /reqproc/proc_get</span>
          <span>POST /reqproc/proc_post</span>
        </div>
      </div>
    ),
    size,
  );
}
