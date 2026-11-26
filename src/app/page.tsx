'use client';

import Header from "./components/header";
import coluna from "../../assets/coluna_hero_1_1x.webp";
import Image from "next/image";
import ButtonPrimary, { ButtonSecundary } from "./components/button";
import GallerySection from "./components/gallery-section";
import ContactSection from "./components/contact-section";
import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowTurnUp, faArrowDown } from "@fortawesome/free-solid-svg-icons";
import { useLanguage } from "./context/language-context";

export default function Home() {
  const { t } = useLanguage();

  return (
    <>
      <Header />

      <main id="conteudo-principal" className="relative min-h-[calc(100dvh-6rem)] bg-carvao-900">
        {/* Hero Section — O Salão de Entrada (Páginas 2 e 3 do PDF) */}
        <section
          aria-labelledby="hero-title"
          className="relative min-h-[calc(100dvh-6rem)] flex flex-col justify-between overflow-hidden bg-carvao-900 border-b border-hairline-dark"
        >
          {/* Fundo Escultural da Coluna — WebP Otimizado (41 KB) */}
          <div className="absolute inset-0 z-0 opacity-40 mix-blend-luminosity pointer-events-none">
            <Image
              src={coluna}
              alt=""
              role="presentation"
              fill
              priority
              sizes="(max-width: 768px) 100vw, 1600px"
              className="object-cover object-[75%_center] lg:object-center"
            />
          </div>

          <div className="relative z-10 flex h-full flex-col text-pedra-400 pt-10 md:pt-16">
            <div className="my-auto ml-[6%] md:ml-[10%] max-w-xl flex flex-col gap-5 sm:gap-6">
              <span className="text-xs uppercase tracking-widest font-jetbrains text-marmore-50 flex items-center gap-2">
                <span className="inline-block w-1.5 h-1.5 rounded-full bg-bronze-500" aria-hidden="true" />
                {t('hero.badge')}
              </span>

              <h1
                id="hero-title"
                className="font-cormorant text-6xl sm:text-8xl lg:text-[122px] leading-[0.85] tracking-tight text-white"
              >
                Pedro
                <br />
                <span className="text-bronze-500 italic">Gabriel.</span>
              </h1>

              <h2 className="font-cormorant text-white text-xl sm:text-2xl">
                {t('hero.role')}
              </h2>

              <p className="font-hanken-grotesk text-base sm:text-lg text-pedra-400 max-w-md leading-relaxed">
                {t('hero.bio')}
              </p>

              {/* Botões de Ação */}
              <div className="flex flex-wrap gap-4 pt-2">
                <Link href="#projetos">
                  <ButtonPrimary conteudo={t('hero.btnProjects')} />
                </Link>
                <Link href="#contato">
                  <ButtonSecundary conteudo={t('hero.btnContact')} />
                </Link>
              </div>

              {/* Placa Arqueológica da Coluna (Conforme PDF Página 2) */}
              <div className="border border-hairline-dark bg-carvao-900/80 p-4 max-w-xs mt-2 font-jetbrains text-[11px] uppercase tracking-[0.14em] text-pedra-400">
                <span className="text-bronze-500 block mb-1">{t('hero.piece')}</span>
                <span>{t('hero.material')}</span>
              </div>
            </div>

            {/* Rodapé da Dobra Hero */}
            <div className="mt-auto flex flex-col sm:flex-row items-start sm:items-end justify-between text-white p-6 md:p-12 font-jetbrains text-[12px] gap-6 border-t border-hairline-dark/60">
              <nav aria-label="Redes sociais" className="flex gap-6">
                <a
                  href="https://github.com/pedrosantosdev08"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-bronze-400 transition-colors flex items-center gap-1.5 text-pedra-400 hover:text-white"
                >
                  Github <FontAwesomeIcon icon={faArrowTurnUp} aria-hidden="true" className="text-[10px]" />
                </a>

                <a
                  href="https://www.linkedin.com/in/pedrodevsantos/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-bronze-400 transition-colors flex items-center gap-1.5 text-pedra-400 hover:text-white"
                >
                  Linkedin <FontAwesomeIcon icon={faArrowTurnUp} aria-hidden="true" className="text-[10px]" />
                </a>
              </nav>

              <div className="flex items-center gap-2 text-pedra-400 text-xs uppercase tracking-wider">
                <FontAwesomeIcon icon={faArrowDown} className="text-bronze-500 animate-bounce" />
                <span>{t('hero.scroll')}</span>
              </div>

              <div className="text-right hidden md:block">
                <p className="text-pedra-400 text-[11px]">I. O início de uma construção</p>
                <ul className="flex gap-2 text-white text-[11px]">
                  <li>Mármore</li>
                  <li aria-hidden="true">&bull;</li>
                  <li>Intenção</li>
                  <li aria-hidden="true">&bull;</li>
                  <li>Código</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Seção I: Sobre — Quem Constrói (Página 4 do PDF — Salão Invertido Mármore-50) */}
        <section
          id="sobre"
          aria-labelledby="sobre-titulo"
          className="relative z-10 flex flex-col lg:flex-row min-h-screen px-6 md:px-14 py-20 text-pedra-600 bg-marmore-50"
        >
          {/* Introdução / Título */}
          <div className="flex flex-col justify-between items-start mb-12 lg:mb-0 lg:w-1/2">
            <div>
              <p className="uppercase font-jetbrains text-[13px] tracking-[0.14em] text-pedra-600">
                {t('about.label')}
              </p>
              <h2
                id="sobre-titulo"
                className="text-carvao-900 text-5xl sm:text-7xl lg:text-[120px] italic tracking-tight font-cormorant leading-[0.9] mt-3"
              >
                {t('about.title1')}
                <br />
                {t('about.title2')}
              </h2>
            </div>

            <div className="uppercase font-jetbrains text-[13px] tracking-[0.14em] text-pedra-600 pt-8 lg:pt-0">
              <p>{t('about.location')}</p>
              <p>{t('about.institution')}</p>
            </div>
          </div>

          {/* Apresentação & Competências */}
          <div className="flex flex-col lg:w-1/2 justify-between">
            <div className="pb-12 font-jetbrains tracking-[0.14em]">
              <article className="flex gap-6 border-t border-t-marmore-300 px-3 py-6">
                <span aria-hidden="true" className="text-2xl text-bronze-700 font-mono">
                  I
                </span>
                <div>
                  <h3 className="uppercase font-jetbrains text-[13px] tracking-[0.14em] text-pedra-600 mb-2">
                    {t('about.art1.title')}
                  </h3>
                  <p className="text-carvao-900 font-hanken-grotesk text-[18px] sm:text-[20px] leading-relaxed">
                    {t('about.art1.text')}
                  </p>
                </div>
              </article>

              <article className="flex gap-6 border-t border-t-marmore-300 px-3 py-6">
                <span aria-hidden="true" className="text-2xl text-bronze-700 font-mono">
                  II
                </span>
                <div>
                  <h3 className="uppercase font-jetbrains text-[13px] tracking-[0.14em] text-pedra-600 mb-2">
                    {t('about.art2.title')}
                  </h3>
                  <p className="text-carvao-900 font-hanken-grotesk text-[18px] sm:text-[20px] leading-relaxed">
                    {t('about.art2.text')}
                  </p>
                </div>
              </article>

              <article className="flex gap-6 border-t border-t-marmore-300 px-3 py-6">
                <span aria-hidden="true" className="text-2xl text-bronze-700 font-mono">
                  III
                </span>
                <div>
                  <h3 className="uppercase font-jetbrains text-[13px] tracking-[0.14em] text-pedra-600 mb-2">
                    {t('about.art3.title')}
                  </h3>
                  <p className="text-carvao-900 font-hanken-grotesk text-[18px] sm:text-[20px] leading-relaxed">
                    {t('about.art3.text')}
                  </p>
                </div>
              </article>
            </div>

            {/* Competências com Linhas Clássicas */}
            <div className="flex flex-col gap-6 border-t border-t-carvao-900 pt-6">
              <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-8">
                <h3 className="uppercase font-jetbrains text-[13px] tracking-[0.14em] text-pedra-600 sm:w-28">
                  Interface
                </h3>
                <ul className="flex flex-wrap items-center gap-2 sm:gap-3 text-lg sm:text-xl text-carvao-900 font-hanken-grotesk">
                  <li>React 19</li>
                  <span aria-hidden="true" className="text-pedra-400">&bull;</span>
                  <li>Next.js</li>
                  <span aria-hidden="true" className="text-pedra-400">&bull;</span>
                  <li>TypeScript</li>
                  <span aria-hidden="true" className="text-pedra-400">&bull;</span>
                  <li>Tailwind CSS</li>
                  <span aria-hidden="true" className="text-pedra-400">&bull;</span>
                  <li>Zustand</li>
                </ul>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-8 border-t border-t-marmore-300 pt-4">
                <h3 className="uppercase font-jetbrains text-[13px] tracking-[0.14em] text-pedra-600 sm:w-28">
                  Servidor
                </h3>
                <ul className="flex flex-wrap items-center gap-2 sm:gap-3 text-lg sm:text-xl text-carvao-900 font-hanken-grotesk">
                  <li>Node.js</li>
                  <span aria-hidden="true" className="text-pedra-400">&bull;</span>
                  <li>APIs REST</li>
                  <span aria-hidden="true" className="text-pedra-400">&bull;</span>
                  <li>Firebase</li>
                </ul>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-8 border-t border-t-marmore-300 pt-4">
                <h3 className="uppercase font-jetbrains text-[13px] tracking-[0.14em] text-pedra-600 sm:w-28">
                  Em estudo
                </h3>
                <ul className="flex flex-wrap items-center gap-2 sm:gap-3 text-lg sm:text-xl text-carvao-900 font-hanken-grotesk">
                  <li>Arquitetura web</li>
                  <span aria-hidden="true" className="text-pedra-400">&bull;</span>
                  <li>Decisões técnicas</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Seção II: Galeria de Projetos com Carrossel GSAP (Página 5 do PDF) */}
        <GallerySection />

        {/* Seção III: Contato / O Ateliê (Página 7 do PDF) */}
        <ContactSection />
      </main>
    </>
  );
}
