import { ImageResponse } from 'next/og';

// Route segment config
export const runtime = 'edge';
export const alt = 'The Secret Place Guide - Coffee with Jesus';
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = 'image/png';

// Image generation
export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          height: '100%',
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          background: 'linear-gradient(135deg, #FAF5ED 0%, #EDE6E0 50%, #D9CCC1 100%)',
          padding: '80px',
        }}
      >
        {/* Warm glow effect */}
        <div
          style={{
            position: 'absolute',
            width: '600px',
            height: '600px',
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(255, 178, 102, 0.3) 0%, rgba(255, 178, 102, 0) 70%)',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
          }}
        />

        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            textAlign: 'center',
            position: 'relative',
          }}
        >
          {/* Title */}
          <h1
            style={{
              fontSize: '72px',
              fontWeight: 'bold',
              color: '#2F251B',
              marginBottom: '20px',
              lineHeight: '1.2',
              maxWidth: '1000px',
            }}
          >
            What if 15 minutes with Jesus could change{' '}
            <span style={{ color: '#FF9A3D' }}>everything?</span>
          </h1>

          {/* Subtitle */}
          <p
            style={{
              fontSize: '32px',
              color: '#4D3B2C',
              marginTop: '20px',
              maxWidth: '900px',
            }}
          >
            Get the free starter guide to begin your devotional journey
          </p>

          {/* Author */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              marginTop: '40px',
              gap: '16px',
            }}
          >
            <div
              style={{
                width: '60px',
                height: '60px',
                borderRadius: '50%',
                background: 'linear-gradient(135deg, #FFD1A3 0%, #FFC185 100%)',
                border: '3px solid #FFC185',
              }}
            />
            <span
              style={{
                fontSize: '28px',
                fontWeight: '600',
                color: '#2F251B',
              }}
            >
              Matheus Martins
            </span>
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}

