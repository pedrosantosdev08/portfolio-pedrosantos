import { ImageResponse } from 'next/og';

export const alt = 'Pedro Gabriel Santos — O Museu da Ágora (Portfólio 2026)';
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = 'image/png';

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          height: '100%',
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          backgroundColor: '#0F0F0E',
          padding: '60px 80px',
          border: '12px solid #171716',
          fontFamily: 'serif',
          color: '#F1ECE3',
        }}
      >
        {/* Topo Arqueológico */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            borderBottom: '1px solid #2E2D2A',
            paddingBottom: '24px',
            fontFamily: 'monospace',
            fontSize: '14px',
            letterSpacing: '0.2em',
            textTransform: 'uppercase',
            color: '#B08D57',
          }}
        >
          <span>O Museu da Ágora</span>
          <span style={{ color: '#9A978F' }}>Portfólio 2026 · Edição I</span>
        </div>

        {/* Centro Monumental */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '16px',
            marginTop: 'auto',
            marginBottom: 'auto',
          }}
        >
          <span
            style={{
              fontFamily: 'monospace',
              fontSize: '13px',
              letterSpacing: '0.25em',
              textTransform: 'uppercase',
              color: '#9A978F',
            }}
          >
            Desenvolvedor Front-end & Full-stack
          </span>
          <h1
            style={{
              fontSize: '84px',
              fontStyle: 'italic',
              fontWeight: 500,
              lineHeight: 0.9,
              color: '#FFFFFF',
              margin: 0,
            }}
          >
            Pedro <span style={{ color: '#B08D57' }}>Gabriel.</span>
          </h1>
          <p
            style={{
              fontSize: '24px',
              color: '#9A978F',
              maxWidth: '850px',
              lineHeight: 1.4,
              fontFamily: 'sans-serif',
              margin: '12px 0 0 0',
            }}
          >
            Projetos expostos como obras sobre pedestais. Interfaces de alta performance construídas com React 19, Next.js, TypeScript e GSAP.
          </p>
        </div>

        {/* Rodapé da Placa */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            borderTop: '1px solid #2E2D2A',
            paddingTop: '24px',
            fontFamily: 'monospace',
            fontSize: '13px',
            letterSpacing: '0.15em',
            textTransform: 'uppercase',
            color: '#9A978F',
          }}
        >
          <span>Olinda — Recife / Pernambuco</span>
          <span style={{ color: '#B08D57' }}>pedrosantosdev.vercel.app</span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
