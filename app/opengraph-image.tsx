import { ImageResponse } from 'next/og';

export const alt = 'Rahul Teja, Software Engineer';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

// The picture shown when the site link is shared.
export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          paddingLeft: 120,
          background: '#f6f6f6',
          color: '#1a1a1a',
        }}
      >
        <div style={{ fontSize: 76 }}>Rahul Teja</div>
        <div style={{ fontSize: 76, color: '#8a8a8a' }}>Software Engineer</div>
        <div style={{ fontSize: 30, marginTop: 36, color: '#444' }}>
          Backends and AI applications with Java, Python and TypeScript
        </div>
      </div>
    ),
    size,
  );
}
