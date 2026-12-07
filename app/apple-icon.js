import { ImageResponse } from 'next/og';

export const size = { width: 180, height: 180 };
export const contentType = 'image/png';

// Home screen version of app/icon.svg
export default function AppleIcon() {
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', background: '#0e0e0e' }}>
        <svg width="180" height="180" viewBox="0 0 64 64">
          <path d="M12 46V18h9.5a7.5 7.5 0 0 1 0 15H12M22 33l8 13M31 18h18M40 18v28" fill="none" stroke="#f2f2f2" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="51" cy="45.5" r="4" fill="#ff7a1a" />
        </svg>
      </div>
    ),
    size,
  );
}
