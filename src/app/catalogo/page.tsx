import Link from 'next/link';
import Header from '../components/header';
import { PROJECTS } from '../../content/projects';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowRight, faArrowLeft } from '@fortawesome/free-solid-svg-icons';

export const metadata = {
  title: "Catálogo Completo das Peças | O Museu da Ágora",
  description: "Visão em grade e catálogo integral de todas as obras, SaaS, APIs e projetos de Pedro Santos.",
};

export default function CatalogoPage() {
  return (
    <>
      <Header />

      <main className="min-h-screen bg-carvao-900 text-marmore-50 px-6 md:px-14 py-12">
        {/* Retorno e Identificação */}
        <div className="flex flex-wrap justify-between items-center pb-8 border-b border-hairline-dark gap-4">
          <Link
            href="/#projetos"
            className="inline-flex items-center gap-3 font-jetbrains text-xs uppercase tracking-[0.18em] text-pedra-400 hover:text-bronze-400 transition-colors"
          >
            <FontAwesomeIcon icon={faArrowLeft} className="text-xs" />
            Voltar ao Carrossel da Galeria
          </Link>

          <span className="font-jetbrains text-xs uppercase tracking-[0.18em] text-bronze-500">
            Catálogo Geral · 06 Peças Catalogadas
          </span>
        </div>

        {/* Cabeçalho Monumental */}
        <header className="py-16 border-b border-hairline-dark">
          <h1 className="font-cormorant text-6xl sm:text-8xl lg:text-[110px] italic tracking-tight text-white leading-tight">
            O Catálogo
          </h1>
          <p className="font-hanken-grotesk text-xl text-pedra-400 max-w-2xl mt-4 leading-relaxed">
            Todas as criações expostas em visão contínua de arquivo. Uma visão rápida e estruturada de cada desafio, solução técnica e repositório.
          </p>
        </header>

        {/* Grade Monumental das Obras */}
        <section aria-label="Todas as peças do catálogo" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 py-16">
          {PROJECTS.map((project) => (
            <article
              key={project.id}
              className="border border-hairline-dark bg-carvao-800 p-8 flex flex-col justify-between hover:border-bronze-500/50 transition-colors group"
            >
              <div>
                <div className="flex justify-between items-center border-b border-hairline-dark pb-4 font-jetbrains text-xs uppercase tracking-[0.18em]">
                  <span className="text-bronze-500">{project.index}</span>
                  <span className="text-pedra-500">{project.order}</span>
                </div>

                <div className="my-6">
                  <span className="font-jetbrains text-[10px] uppercase tracking-[0.14em] text-pedra-400 block mb-2">
                    {project.categoryLabel} · {project.year}
                  </span>
                  <h2 className="font-cormorant text-3xl sm:text-4xl font-medium text-marmore-50 group-hover:text-bronze-400 transition-colors">
                    {project.title}
                  </h2>
                  <p className="font-hanken-grotesk text-pedra-400 text-sm mt-3 leading-relaxed">
                    {project.summary}
                  </p>
                </div>

                {/* Badges de Stack */}
                <div className="flex flex-wrap gap-1.5 py-4">
                  {project.stack.slice(0, 4).map((tech) => (
                    <span
                      key={tech}
                      className="font-jetbrains text-[10px] uppercase tracking-wider px-2 py-1 border border-pedra-500/30 text-pedra-400 bg-carvao-900"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Botão para a Página da Obra */}
              <div className="border-t border-hairline-dark pt-6 mt-6">
                <Link
                  href={`/projetos/${project.slug}`}
                  className="inline-flex items-center justify-between w-full font-jetbrains text-xs uppercase tracking-[0.14em] text-marmore-50 group-hover:text-bronze-400 transition-colors"
                >
                  <span>Examinar Peça</span>
                  <FontAwesomeIcon icon={faArrowRight} className="text-xs" />
                </Link>
              </div>
            </article>
          ))}
        </section>
      </main>
    </>
  );
}
