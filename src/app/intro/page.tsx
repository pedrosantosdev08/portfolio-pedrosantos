'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowRight } from '@fortawesome/free-solid-svg-icons';

export default function IntroPage() {
  const [phase, setPhase] = useState<'I' | 'II' | 'III'>('II');

  useGSAP(() => {
    // Efeito de pulso solene na coluna e contadores arqueológicos
    const tl = gsap.timeline({ repeat: -1 });
    tl.to('.preloader-bar', { scaleX: 0.33, duration: 0.8, ease: 'power2.inOut', onComplete: () => setPhase('I') })
      .to('.preloader-bar', { scaleX: 0.66, duration: 1.0, ease: 'power2.inOut', onComplete: () => setPhase('II') })
      .to('.preloader-bar', { scaleX: 1.0, duration: 0.9, ease: 'power2.inOut', onComplete: () => setPhase('III') });
  });

  return (
    <main className="min-h-screen bg-carvao-900 text-marmore-50 flex flex-col justify-between p-6 sm:p-14 relative overflow-hidden select-none">
      {/* Topo do Preloader: Conforme Página 1 do PDF */}
      <header className="flex justify-between items-center w-full z-10 font-jetbrains text-xs uppercase tracking-[0.18em]">
        <span className="text-pedra-400">
          Entrada — Museu da Ágora
        </span>

        <Link
          href="/"
          className="inline-flex items-center gap-2 text-marmore-50 hover:text-bronze-400 transition-colors"
        >
          Pular Intro <FontAwesomeIcon icon={faArrowRight} className="text-xs" />
        </Link>
      </header>

      {/* Centro: Nome e Invocação da Ágora */}
      <div className="flex flex-col items-center justify-center text-center my-auto z-10">
        <h1 className="font-cormorant text-5xl sm:text-7xl lg:text-9xl italic font-medium tracking-tight text-white">
          Pedro Gabriel
        </h1>
        <p className="font-jetbrains text-xs sm:text-sm uppercase tracking-[0.24em] text-bronze-500 mt-4">
          Desenvolvedor Front-end & Full-stack
        </p>

        {/* Linha de Progresso Mármore / Bronze */}
        <div className="w-64 sm:w-80 h-[2px] bg-hairline-dark mt-12 overflow-hidden">
          <div className="preloader-bar w-full h-full bg-bronze-500 origin-left" />
        </div>
      </div>

      {/* Rodapé do Preloader: Página 1 do PDF */}
      <footer className="flex justify-between items-end w-full z-10 font-jetbrains text-xs uppercase tracking-[0.18em] text-pedra-500 border-t border-hairline-dark/50 pt-6">
        <div>
          <span>{phase}</span>
          <span className="text-pedra-600"> / III</span>
        </div>

        <div className="text-right text-pedra-400">
          <span>
            {phase === 'I' && 'Alinhando os alicerces'}
            {phase === 'II' && 'Erguendo a coluna'}
            {phase === 'III' && 'Polindo o mármore'}
          </span>
        </div>
      </footer>
    </main>
  );
}
