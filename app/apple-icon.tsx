import { ImageResponse } from 'next/og';

export const size = { width: 180, height: 180 };
export const contentType = 'image/png';

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#0B1630' }}>
        <svg width="110" height="110" viewBox="0 0 64 64">
          <path d="M23 17h20M23 17v30M23 31h14" stroke="#E8B86D" strokeWidth="5" strokeLinecap="round" fill="none" />
        </svg>
      </div>
    ),
    size,
  );
}
