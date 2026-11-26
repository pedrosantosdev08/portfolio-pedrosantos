'use client';

import { useEffect, useRef, useState } from 'react';

export default function MuseumCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [isPointer, setIsPointer] = useState(false);

  useEffect(() => {
    const isTouch = window.matchMedia('(pointer: coarse)').matches;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (isTouch || prefersReducedMotion) {
      return;
    }

    // Ativa visibilidade no primeiro movimento real do mouse para evitar setState síncrono no mount
    let hasInitialized = false;

    let mouseX = -100;
    let mouseY = -100;
    let ringX = -100;
    let ringY = -100;

    const onMouseMove = (e: MouseEvent) => {
      if (!hasInitialized) {
        hasInitialized = true;
        setVisible(true);
      }
      mouseX = e.clientX;
      mouseY = e.clientY;

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`;
      }

      // Detecta elementos interativos sob o cursor
      const target = e.target as HTMLElement | null;
      if (
        target?.closest('a') ||
        target?.closest('button') ||
        target?.closest('input') ||
        target?.closest('textarea') ||
        target?.getAttribute('role') === 'button'
      ) {
        setIsPointer(true);
      } else {
        setIsPointer(false);
      }
    };

    let animationFrameId: number;

    const animateRing = () => {
      // Interpolação suave para o anel de bronze externo
      ringX += (mouseX - ringX) * 0.18;
      ringY += (mouseY - ringY) * 0.18;

      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;
      }

      animationFrameId = requestAnimationFrame(animateRing);
    };

    window.addEventListener('mousemove', onMouseMove);
    animationFrameId = requestAnimationFrame(animateRing);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  if (!visible) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-50 overflow-hidden select-none" aria-hidden="true">
      {/* Ponto central fixo de 6px */}
      <div
        ref={dotRef}
        className="fixed top-0 left-0 w-1.5 h-1.5 -ml-[3px] -mt-[3px] bg-bronze-500 rounded-full transition-opacity duration-200 pointer-events-none will-change-transform"
      />

      {/* Anel externo fluido de 36px / 56px no hover */}
      <div
        ref={ringRef}
        className={`fixed top-0 left-0 rounded-full border border-bronze-500/60 pointer-events-none transition-all duration-300 will-change-transform ${
          isPointer
            ? 'w-14 h-14 -ml-7 -mt-7 bg-bronze-500/10 border-bronze-400 scale-100'
            : 'w-9 h-9 -ml-[18px] -mt-[18px] scale-90'
        }`}
      />
    </div>
  );
}
