'use client';

import { useState } from 'react';
import Link from 'next/link';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faDownload, faBars, faXmark } from '@fortawesome/free-solid-svg-icons';
import { useLanguage } from '../context/language-context';

export default function Header() {
  const { language, setLanguage, t } = useLanguage();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="relative flex justify-between items-center h-24 bg-carvao-800 px-6 lg:px-12 after:content-[''] after:absolute after:bottom-0 after:left-1/2 after:-translate-x-1/2 after:w-[90%] after:h-px after:bg-white/10 z-40">
      {/* Logotipo / Brasão Clássico */}
      <Link
        href="/"
        className="flex items-center gap-3 group focus-visible:outline-2 focus-visible:outline-bronze-500"
        aria-label="Ir para o início do Museu da Ágora"
      >
        <svg
          fill="none"
          aria-hidden="true"
          className="h-10 w-10 text-bronze-400 group-hover:scale-105 transition-transform"
          viewBox="0 0 40 50"
        >
          <path
            d="M7 6h26M5 10h30M9 14h22M11 16v24m6-24v24m6-24v24m6-24v24M7 42h26M5 46h30M9 14C1 14 1 3 8 3c6 0 6 8 1 8m22 3c8 0 8-11 1-11-6 0-6 8-1 8"
            stroke="currentColor"
            strokeWidth="1.5"
          />
        </svg>
        <div className="flex flex-col font-hanken-grotesk text-marmore-50">
          <span className="font-medium tracking-wide">Pedro Gabriel</span>
          <small className="text-pedra-400 uppercase font-jetbrains text-[10px] tracking-wider">
            Museu da Ágora
          </small>
        </div>
      </Link>

      {/* Navegação Desktop */}
      <nav aria-label="Navegação da Galeria" className="hidden md:block">
        <ul className="flex gap-4 sm:gap-6 text-[12px] font-jetbrains text-marmore-50">
          <li>
            <Link
              href="/#sobre"
              className="hover:text-bronze-400 transition-colors focus-visible:outline-2 focus-visible:outline-bronze-500"
            >
              <span className="text-bronze-400 mr-1" aria-hidden="true">01</span>
              {t('nav.about')}
            </Link>
          </li>
          <li>
            <Link
              href="/#projetos"
              className="hover:text-bronze-400 transition-colors focus-visible:outline-2 focus-visible:outline-bronze-500"
            >
              <span className="text-bronze-400 mr-1" aria-hidden="true">02</span>
              {t('nav.projects')}
            </Link>
          </li>
          <li>
            <Link
              href="/catalogo"
              className="hover:text-bronze-400 transition-colors focus-visible:outline-2 focus-visible:outline-bronze-500"
            >
              {t('nav.catalog')}
            </Link>
          </li>
          <li>
            <Link
              href="/curadoria"
              className="hover:text-bronze-400 transition-colors focus-visible:outline-2 focus-visible:outline-bronze-500"
            >
              {t('nav.curation')}
            </Link>
          </li>
          <li>
            <Link
              href="/#contato"
              className="hover:text-bronze-400 transition-colors focus-visible:outline-2 focus-visible:outline-bronze-500"
            >
              <span className="text-bronze-400 mr-1" aria-hidden="true">03</span>
              {t('nav.contact')}
            </Link>
          </li>
        </ul>
      </nav>

      {/* Controles de Idioma e Ações Desktop */}
      <div className="hidden md:flex text-[12px] font-jetbrains items-center gap-6 text-marmore-50">
        <div className="flex items-center gap-1.5" aria-label="Seletor de idioma">
          <button
            type="button"
            onClick={() => setLanguage('pt')}
            className={`transition-colors cursor-pointer ${
              language === 'pt' ? 'text-bronze-500 font-semibold' : 'text-pedra-400 hover:text-marmore-50'
            }`}
            aria-label="Português do Brasil"
          >
            PT
          </button>
          <span className="text-pedra-600" aria-hidden="true">/</span>
          <button
            type="button"
            onClick={() => setLanguage('en')}
            className={`transition-colors cursor-pointer ${
              language === 'en' ? 'text-bronze-500 font-semibold' : 'text-pedra-400 hover:text-marmore-50'
            }`}
            aria-label="English"
          >
            EN
          </button>
        </div>

        <div>
          <Link
            href="/curriculo"
            className="flex items-center gap-2 hover:text-bronze-400 transition-colors focus-visible:outline-2 focus-visible:outline-bronze-500 cursor-pointer"
          >
            {t('nav.resume')} <FontAwesomeIcon icon={faDownload} className="text-xs" aria-hidden="true" />
          </Link>
        </div>
      </div>

      {/* Botão Menu Mobile (Página 3 do PDF) */}
      <div className="flex md:hidden items-center gap-4">
        <div className="flex items-center gap-1 text-xs font-jetbrains">
          <button
            type="button"
            onClick={() => setLanguage('pt')}
            className={language === 'pt' ? 'text-bronze-500 font-bold' : 'text-pedra-400'}
          >
            PT
          </button>
          <span className="text-pedra-600">/</span>
          <button
            type="button"
            onClick={() => setLanguage('en')}
            className={language === 'en' ? 'text-bronze-500 font-bold' : 'text-pedra-400'}
          >
            EN
          </button>
        </div>

        <button
          type="button"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-expanded={mobileMenuOpen}
          aria-label={mobileMenuOpen ? 'Fechar menu da galeria' : 'Abrir menu da galeria'}
          className="text-marmore-50 p-2 border border-hairline-dark hover:border-bronze-500 transition-colors"
        >
          <FontAwesomeIcon icon={mobileMenuOpen ? faXmark : faBars} className="text-base" />
        </button>
      </div>

      {/* Painel do Menu Mobile Deslizante */}
      {mobileMenuOpen && (
        <div className="md:hidden absolute top-24 left-0 w-full bg-carvao-900 border-b border-hairline-dark p-6 flex flex-col gap-6 z-50">
          <nav aria-label="Navegação mobile">
            <ul className="flex flex-col gap-4 font-jetbrains text-sm uppercase tracking-wider text-marmore-50">
              <li>
                <Link
                  href="/#sobre"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block hover:text-bronze-400 py-1"
                >
                  <span className="text-bronze-400 mr-2">01</span> {t('nav.about')}
                </Link>
              </li>
              <li>
                <Link
                  href="/#projetos"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block hover:text-bronze-400 py-1"
                >
                  <span className="text-bronze-400 mr-2">02</span> {t('nav.projects')}
                </Link>
              </li>
              <li>
                <Link
                  href="/catalogo"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block hover:text-bronze-400 py-1"
                >
                  {t('nav.catalog')}
                </Link>
              </li>
              <li>
                <Link
                  href="/curadoria"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block hover:text-bronze-400 py-1"
                >
                  {t('nav.curation')}
                </Link>
              </li>
              <li>
                <Link
                  href="/#contato"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block hover:text-bronze-400 py-1"
                >
                  <span className="text-bronze-400 mr-2">03</span> {t('nav.contact')}
                </Link>
              </li>
              <li className="pt-2 border-t border-hairline-dark">
                <Link
                  href="/curriculo"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center justify-between text-bronze-500 py-1"
                >
                  <span>{t('nav.resume')}</span>
                  <FontAwesomeIcon icon={faDownload} className="text-xs" />
                </Link>
              </li>
            </ul>
          </nav>
        </div>
      )}
    </header>
  );
}
