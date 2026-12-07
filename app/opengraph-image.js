import { ImageResponse } from 'next/og';

export const alt = 'Rahul Teja, Software Engineer';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function Image() {
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '0 90px', background: '#0e0e0e', color: '#f2f2f2' }}>
        <div style={{ fontSize: 120 }}>Rahul Teja</div>
        <div style={{ fontSize: 72, color: '#848484' }}>Software Engineer</div>
        <div style={{ fontSize: 32, color: '#b4b4b4', marginTop: 48 }}>Backends and AI applications with Java, Python and TypeScript</div>
      </div>
    ),
    size,
  );
}
