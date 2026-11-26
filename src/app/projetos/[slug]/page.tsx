import Link from 'next/link';
import { notFound } from 'next/navigation';
import Header from '../../components/header';
import { PROJECTS } from '../../../content/projects';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowLeft, faArrowTurnUp } from '@fortawesome/free-solid-svg-icons';

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return PROJECTS.map((project) => ({
    slug: project.slug,
  }));
}

export default async function ProjectDetailPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.slug === slug);

  if (!project) {
    notFound();
  }

  return (
    <>
      <Header />

      <main className="min-h-screen bg-carvao-900 text-marmore-50 px-6 md:px-14 py-12">
        {/* Navegação de Retorno: Página 6 do PDF */}
        <div className="pb-8 border-b border-hairline-dark">
          <Link
            href="/#projetos"
            className="inline-flex items-center gap-3 font-jetbrains text-xs uppercase tracking-[0.18em] text-pedra-400 hover:text-bronze-400 transition-colors"
          >
            <FontAwesomeIcon icon={faArrowLeft} className="text-xs" />
            Voltar à Galeria
          </Link>
        </div>

        {/* Cabeçalho da Obra Exposta */}
        <header className="py-12 border-b border-hairline-dark">
          <div className="flex flex-wrap justify-between items-baseline gap-4">
            <span className="font-jetbrains text-xs uppercase tracking-[0.18em] text-bronze-500">
              {project.index} · {project.order}
            </span>
            <span className="font-jetbrains text-xs uppercase tracking-[0.14em] text-pedra-400">
              {project.categoryLabel} · ANO {project.year}
            </span>
          </div>

          <h1 className="font-cormorant text-5xl sm:text-7xl lg:text-[100px] italic tracking-tight text-white mt-4 leading-tight">
            {project.title}
          </h1>

          <p className="font-hanken-grotesk text-xl text-pedra-400 max-w-2xl mt-4 leading-relaxed">
            {project.summary}
          </p>
        </header>

        {/* Ficha Técnica e Peça Arqueológica (Página 6 do PDF) */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 py-16">
          {/* Lado Esquerdo: Diagnóstico e Execução */}
          <div className="lg:col-span-7 flex flex-col gap-12">
            <div>
              <span className="font-jetbrains text-xs uppercase tracking-[0.18em] text-pedra-400 block mb-3">
                Problema
              </span>
              <p className="font-hanken-grotesk text-lg text-marmore-100 leading-relaxed">
                {project.problem}
              </p>
            </div>

            <div className="border-t border-hairline-dark pt-8">
              <span className="font-jetbrains text-xs uppercase tracking-[0.18em] text-pedra-400 block mb-3">
                O que fiz
              </span>
              <p className="font-hanken-grotesk text-lg text-marmore-100 leading-relaxed">
                {project.solution}
              </p>
            </div>

            {/* Destaques Técnicos */}
            <div className="border-t border-hairline-dark pt-8">
              <span className="font-jetbrains text-xs uppercase tracking-[0.18em] text-pedra-400 block mb-4">
                Destaques da Construção
              </span>
              <ul className="flex flex-col gap-3 font-hanken-grotesk text-base text-pedra-400">
                {project.highlights.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <span className="text-bronze-500 font-jetbrains text-xs mt-1" aria-hidden="true">
                      0{idx + 1}
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Lado Direito: Capa Mineral, Stack e Links de Acesso */}
          <div className="lg:col-span-5 flex flex-col gap-8">
            {/* Moldura da Peça */}
            <div className="aspect-[16/10] bg-carvao-800 border border-hairline-dark p-8 flex flex-col items-center justify-center text-center relative overflow-hidden">
              <div className="absolute top-4 left-4 font-jetbrains text-[10px] text-bronze-500 uppercase tracking-widest">
                Peça {project.index.split('/')[0].trim()}
              </div>
              <span className="font-cormorant text-3xl italic text-marmore-50 mb-2">
                {project.title}
              </span>
              <span className="font-jetbrains text-[10px] uppercase tracking-[0.18em] text-pedra-400">
                Capa — Captura em tons de pedra
              </span>
            </div>

            {/* Painel de Metadados: Stack */}
            <div className="border border-hairline-dark bg-carvao-800 p-6 flex flex-col gap-4">
              <span className="font-jetbrains text-xs uppercase tracking-[0.18em] text-pedra-400">
                Stack Tecnológica
              </span>
              <div className="flex flex-wrap gap-2">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="font-jetbrains text-xs uppercase tracking-wider px-3 py-1.5 border border-pedra-500/30 text-marmore-50 bg-carvao-900"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Links da Obra */}
            <div className="border border-hairline-dark bg-carvao-800 p-6 flex flex-col gap-4">
              <span className="font-jetbrains text-xs uppercase tracking-[0.18em] text-pedra-400">
                Links da Peça
              </span>
              <div className="flex flex-col gap-3 font-jetbrains text-xs uppercase tracking-[0.14em]">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-between p-3 border border-bronze-500 bg-bronze-500/10 text-bronze-400 hover:bg-bronze-500 hover:text-carvao-900 transition-colors"
                  >
                    <span>Ver Demonstração ao Vivo</span>
                    <FontAwesomeIcon icon={faArrowTurnUp} className="text-xs" />
                  </a>
                )}
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-between p-3 border border-pedra-500 text-marmore-50 hover:border-bronze-400 hover:text-bronze-400 transition-colors"
                  >
                    <span>Repositório GitHub</span>
                    <FontAwesomeIcon icon={faArrowTurnUp} className="text-xs" />
                  </a>
                )}
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
