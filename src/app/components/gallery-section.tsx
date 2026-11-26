'use client';

import { useState, useRef } from 'react';
import Link from 'next/link';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowRight, faArrowLeft } from '@fortawesome/free-solid-svg-icons';
import { PROJECTS, ProjectCategory } from '../../content/projects';
import { useLanguage } from '../context/language-context';

export default function GallerySection() {
  const { t } = useLanguage();
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>('todos');
  const [activeIndex, setActiveIndex] = useState(0);

  const containerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  const filteredProjects = selectedCategory === 'todos'
    ? PROJECTS
    : PROJECTS.filter(p => p.category === selectedCategory);

  // GSAP: Animação suave entre slides do carrossel
  useGSAP(() => {
    if (!trackRef.current) return;

    // Calculamos o deslocamento com base no item ativo
    const isMobile = window.innerWidth < 768;
    const slideOffset = isMobile ? activeIndex * 90 : activeIndex * 65;

    gsap.to(trackRef.current, {
      xPercent: -slideOffset,
      duration: 0.85,
      ease: 'power3.out',
    });

    // Animação de entrada sutil nos textos da peça selecionada
    gsap.fromTo(
      `.project-card-${activeIndex} .pedestal-reveal`,
      { y: 15, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.6, stagger: 0.08, ease: 'power2.out' }
    );
  }, { dependencies: [activeIndex, filteredProjects], scope: containerRef });

  const nextSlide = () => {
    setActiveIndex((prev) => (prev + 1 < filteredProjects.length ? prev + 1 : 0));
  };

  const prevSlide = () => {
    setActiveIndex((prev) => (prev - 1 >= 0 ? prev - 1 : filteredProjects.length - 1));
  };

  const handleCategoryChange = (cat: ProjectCategory) => {
    setSelectedCategory(cat);
    setActiveIndex(0);
  };

  return (
    <section
      id="projetos"
      aria-labelledby="projetos-titulo"
      ref={containerRef}
      className="relative z-10 flex flex-col min-h-screen px-6 md:px-14 py-20 text-white bg-carvao-900 border-t border-hairline-dark overflow-hidden"
    >
      <div className="flex flex-col gap-2">
        <span className="uppercase font-jetbrains text-[13px] tracking-[0.14em] text-pedra-400">
          II — Projetos
        </span>

        <header className="flex flex-col xl:flex-row justify-between w-full xl:items-end gap-8 pb-10 border-b border-hairline-dark">
          <div>
            <h2
              id="projetos-titulo"
              className="text-5xl sm:text-7xl lg:text-[110px] italic tracking-[-0.03em] font-cormorant leading-[0.9]"
            >
              {t('gallery.title')}
            </h2>
            <p className="font-hanken-grotesk text-pedra-400 mt-3 max-w-lg text-sm sm:text-base">
              {t('gallery.desc')}
            </p>
          </div>

          {/* Filtros em conformidade com o PDF */}
          <nav aria-label="Filtrar galeria de projetos" className="font-jetbrains tracking-[0.14em] text-xs uppercase">
            <ul className="flex flex-wrap gap-4 sm:gap-6 text-pedra-400">
              <li>
                <button
                  type="button"
                  onClick={() => handleCategoryChange('todos')}
                  className={`pb-1 transition-colors cursor-pointer ${
                    selectedCategory === 'todos'
                      ? 'text-marmore-50 border-b-2 border-bronze-500 font-medium'
                      : 'hover:text-marmore-50'
                  }`}
                >
                  Todos ({PROJECTS.length.toString().padStart(2, '0')})
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => handleCategoryChange('web-apps')}
                  className={`pb-1 transition-colors cursor-pointer ${
                    selectedCategory === 'web-apps'
                      ? 'text-marmore-50 border-b-2 border-bronze-500 font-medium'
                      : 'hover:text-marmore-50'
                  }`}
                >
                  Web Apps
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => handleCategoryChange('sites')}
                  className={`pb-1 transition-colors cursor-pointer ${
                    selectedCategory === 'sites'
                      ? 'text-marmore-50 border-b-2 border-bronze-500 font-medium'
                      : 'hover:text-marmore-50'
                  }`}
                >
                  Sites
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => handleCategoryChange('apis')}
                  className={`pb-1 transition-colors cursor-pointer ${
                    selectedCategory === 'apis'
                      ? 'text-marmore-50 border-b-2 border-bronze-500 font-medium'
                      : 'hover:text-marmore-50'
                  }`}
                >
                  APIs / Back-end
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => handleCategoryChange('academicos')}
                  className={`pb-1 transition-colors cursor-pointer ${
                    selectedCategory === 'academicos'
                      ? 'text-marmore-50 border-b-2 border-bronze-500 font-medium'
                      : 'hover:text-marmore-50'
                  }`}
                >
                  Acadêmicos
                </button>
              </li>
            </ul>
          </nav>
        </header>
      </div>

      {/* Controles do Carrossel e Contadores */}
      <div className="flex justify-between items-center py-6 font-jetbrains text-xs uppercase tracking-[0.14em]">
        <div className="flex items-center gap-2 text-pedra-400">
          <span className="text-bronze-500 font-medium">
            {(activeIndex + 1).toString().padStart(2, '0')}
          </span>
          <span aria-hidden="true">/</span>
          <span>{filteredProjects.length.toString().padStart(2, '0')}</span>
          <span className="hidden sm:inline-block ml-4 text-[11px] text-pedra-500">
            • Role ou use os controles para explorar
          </span>
          <div className="hidden sm:flex items-center gap-4">
            <Link
              href="/catalogo"
              className="font-jetbrains text-xs uppercase tracking-[0.14em] text-pedra-400 hover:text-bronze-400 border border-hairline-dark px-4 py-2 hover:border-bronze-500/50 transition-colors"
            >
              Ver Catálogo Completo ↗
            </Link>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={prevSlide}
            aria-label="Obra anterior na galeria"
            className="w-11 h-11 border border-pedra-500/50 hover:border-bronze-500 hover:text-bronze-500 flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-marmore-50"
          >
            <FontAwesomeIcon icon={faArrowLeft} className="text-xs" />
          </button>
          <button
            type="button"
            onClick={nextSlide}
            aria-label="Próxima obra na galeria"
            className="w-11 h-11 border border-pedra-500/50 hover:border-bronze-500 hover:text-bronze-500 flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-marmore-50"
          >
            <FontAwesomeIcon icon={faArrowRight} className="text-xs" />
          </button>
        </div>
      </div>

      {/* Pista do Carrossel GSAP */}
      <div className="relative w-full overflow-visible py-4">
        <div
          ref={trackRef}
          className="flex gap-8 transition-transform will-change-transform"
          style={{ width: `${filteredProjects.length * 75}%` }}
        >
          {filteredProjects.map((project, idx) => {
            const isCurrent = idx === activeIndex;

            return (
              <article
                key={project.id}
                className={`project-card-${idx} relative flex-shrink-0 w-[85vw] md:w-[60vw] max-w-4xl border border-hairline-dark bg-carvao-800 p-6 sm:p-10 transition-opacity duration-500 ${
                  isCurrent ? 'opacity-100 ring-1 ring-white/10' : 'opacity-40 hover:opacity-75'
                }`}
              >
                {/* Cabeçalho da Placa Arqueológica */}
                <div className="flex flex-wrap justify-between items-start gap-4 border-b border-hairline-dark pb-6">
                  <div>
                    <span className="font-jetbrains text-xs uppercase tracking-[0.18em] text-bronze-500 block">
                      {project.index} · {project.order}
                    </span>
                    <span className="font-jetbrains text-[11px] uppercase tracking-[0.14em] text-pedra-400 mt-1 block">
                      {project.categoryLabel}
                    </span>
                  </div>
                  <span className="font-jetbrains text-xs text-pedra-500">
                    Ano: {project.year}
                  </span>
                </div>

                {/* Conteúdo Central e Mockup em Pedra */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 my-8 items-center">
                  <div className="lg:col-span-7 flex flex-col gap-4">
                    <h3 className="pedestal-reveal font-cormorant text-4xl sm:text-5xl font-medium tracking-tight text-marmore-50">
                      {project.title}
                    </h3>
                    <p className="pedestal-reveal font-hanken-grotesk text-pedra-400 text-base sm:text-lg leading-relaxed">
                      {project.summary}
                    </p>

                    {/* Stack em badges mono */}
                    <div className="pedestal-reveal flex flex-wrap gap-2 pt-2">
                      {project.stack.map((tech) => (
                        <span
                          key={tech}
                          className="font-jetbrains text-[11px] uppercase tracking-wider px-2.5 py-1 border border-pedra-500/40 text-marmore-100 bg-carvao-900/60"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Espaço da Peça / Moldura Mineral */}
                  <div className="lg:col-span-5 relative aspect-[16/10] bg-carvao-900 border border-hairline-dark flex flex-col items-center justify-center p-6 text-center group overflow-hidden">
                    <div className="absolute inset-0 bg-radial from-pedra-600/10 to-transparent pointer-events-none" />
                    <span className="font-cormorant text-2xl italic text-pedra-400 group-hover:text-bronze-400 transition-colors">
                      {project.title}
                    </span>
                    <span className="font-jetbrains text-[10px] uppercase tracking-[0.18em] text-pedra-500 mt-2">
                      Capa — Captura em tons de pedra
                    </span>
                    <div className="mt-4 w-12 h-px bg-bronze-500/40 group-hover:w-20 transition-all duration-300" />
                  </div>
                </div>

                {/* Rodapé do Pedestal com Botão de Ação */}
                <div className="flex flex-wrap justify-between items-center gap-4 border-t border-hairline-dark pt-6">
                  <div className="font-jetbrains text-xs text-pedra-400">
                    {project.highlights[0]}
                  </div>

                  <Link
                    href={`/projetos/${project.slug}`}
                    className="inline-flex items-center gap-3 bg-bronze-500 hover:bg-bronze-400 focus-visible:outline-2 focus-visible:outline-marmore-50 text-carvao-900 font-jetbrains text-xs uppercase tracking-[0.14em] px-6 py-3 transition-colors cursor-pointer"
                  >
                    Ver Peça
                    <FontAwesomeIcon icon={faArrowRight} className="text-xs" />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
