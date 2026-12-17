import { ImageResponse } from 'next/og';
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { event } from '@/content/event';

export const alt = 'Приглашение на деловой завтрак FlexSoft';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

const font = (file: string) => readFile(join(process.cwd(), 'assets/og', file));

export default async function Image() {
  const [mCyr, mLat, oCyr, oLat] = await Promise.all([
    font('manrope-cyrillic-600-normal.woff'),
    font('manrope-latin-600-normal.woff'),
    font('onest-cyrillic-400-normal.woff'),
    font('onest-latin-400-normal.woff'),
  ]);

  const gold = '#E8B86D';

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
          background: 'linear-gradient(180deg, #050B1A 0%, #0B1630 100%)',
          color: '#F3F5FA',
          fontFamily: 'Onest',
          position: 'relative',
        }}
      >
        {/* свечение горизонта */}
        <div
          style={{
            position: 'absolute',
            left: -300,
            top: 520,
            width: 1800,
            height: 1800,
            borderRadius: 9999,
            background: '#050B1A',
            boxShadow: '0 -2px 0 rgba(255,225,175,0.8), 0 -20px 80px rgba(232,184,109,0.35), 0 -80px 200px rgba(80,120,240,0.3)',
          }}
        />

        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <div
            style={{
              width: 44,
              height: 44,
              borderRadius: 11,
              border: `2px solid ${gold}`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: gold,
              fontFamily: 'Manrope',
              fontSize: 26,
            }}
          >
            F
          </div>
          <div style={{ fontFamily: 'Manrope', fontSize: 30, letterSpacing: -0.5 }}>FlexSoft</div>
          <div style={{ marginLeft: 20, fontSize: 18, letterSpacing: 3, color: '#A3AEC8', textTransform: 'uppercase' }}>
            Закрытое приглашение
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', marginTop: -40 }}>
          <div style={{ fontFamily: 'Manrope', fontSize: 84, lineHeight: 1.02, letterSpacing: -3.5 }}>Приглашение</div>
          <div style={{ fontFamily: 'Manrope', fontSize: 84, lineHeight: 1.02, letterSpacing: -3.5, color: '#C9D1E4' }}>
            на деловой завтрак
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 28, fontSize: 30 }}>
          <div style={{ display: 'flex', fontFamily: 'Manrope', color: gold }}>
            {event.dateLabel} · {event.startTime}
          </div>
          <div style={{ width: 1, height: 32, background: 'rgba(255,255,255,0.2)' }} />
          <div style={{ display: 'flex', color: '#DDE3F0' }}>
            {event.venue.name}, {event.venue.city}
          </div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: 'Manrope', data: mCyr, weight: 600, style: 'normal' },
        { name: 'Manrope', data: mLat, weight: 600, style: 'normal' },
        { name: 'Onest', data: oCyr, weight: 400, style: 'normal' },
        { name: 'Onest', data: oLat, weight: 400, style: 'normal' },
      ],
    },
  );
}
