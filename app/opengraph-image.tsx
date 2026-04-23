import { ImageResponse } from 'next/og'

export const alt = 'VibrantAd - Creative Digital Agency Malaysia'
export const size = {
  width: 1200,
  height: 630,
}
export const contentType = 'image/png'

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          position: 'relative',
          overflow: 'hidden',
          background:
            'radial-gradient(circle at 20% 20%, rgba(89,82,156,0.35), transparent 28%), radial-gradient(circle at 80% 30%, rgba(222,190,239,0.18), transparent 25%), linear-gradient(135deg, #0d0b20 0%, #100e26 100%)',
          color: 'white',
          fontFamily: 'sans-serif',
        }}
      >
        <div
          style={{
            position: 'absolute',
            inset: 0,
            backgroundImage:
              'linear-gradient(rgba(222,190,239,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(222,190,239,0.04) 1px, transparent 1px)',
            backgroundSize: '48px 48px',
          }}
        />

        <div
          style={{
            position: 'relative',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            padding: '64px',
            width: '100%',
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '14px',
            }}
          >
            <div
              style={{
                width: '54px',
                height: '54px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                borderRadius: '16px',
                background: 'linear-gradient(135deg, #fadfd2 0%, #debeef 55%, #9b8fc0 100%)',
                color: '#080808',
                fontSize: '24px',
                fontWeight: 800,
              }}
            >
              V
            </div>
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <div style={{ fontSize: 34, fontWeight: 800 }}>VibrantAd</div>
              <div style={{ fontSize: 18, color: 'rgba(222,190,239,0.72)' }}>Creative Digital Agency · Malaysia</div>
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', maxWidth: '860px' }}>
            <div style={{ fontSize: 66, fontWeight: 800, lineHeight: 1.04, letterSpacing: '-0.04em' }}>
              Creative, strategy, and digital execution built to move brands forward.
            </div>
            <div style={{ marginTop: '24px', fontSize: 28, lineHeight: 1.5, color: 'rgba(250,223,210,0.78)' }}>
              Social media, AI automation, websites, SEO, and digital growth systems in Malaysia.
            </div>
          </div>

          <div
            style={{
              display: 'flex',
              gap: '18px',
            }}
          >
            {['Social', 'Web', 'Automation', 'Growth'].map((item) => (
              <div
                key={item}
                style={{
                  borderRadius: '999px',
                  border: '1px solid rgba(222,190,239,0.18)',
                  background: 'rgba(255,255,255,0.04)',
                  padding: '12px 18px',
                  fontSize: 18,
                  color: 'rgba(222,190,239,0.82)',
                }}
              >
                {item}
              </div>
            ))}
          </div>
        </div>
      </div>
    ),
    size
  )
}
