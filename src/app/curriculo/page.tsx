import Link from 'next/link';
import Header from '../components/header';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faDownload, faArrowLeft } from '@fortawesome/free-solid-svg-icons';

export const metadata = {
  title: "Currículo & Trajetória Profissional | Pedro Santos",
  description: "Currículo executivo de Pedro Santos: estudante de Sistemas de Informação, desenvolvedor Front-end & Full-stack.",
};

export default function CurriculoPage() {
  return (
    <>
      <Header />

      <main className="min-h-screen bg-carvao-900 text-marmore-50 px-6 md:px-14 py-12">
        {/* Retorno e Download do PDF */}
        <div className="flex flex-wrap justify-between items-center pb-8 border-b border-hairline-dark gap-4">
          <Link
            href="/"
            className="inline-flex items-center gap-3 font-jetbrains text-xs uppercase tracking-[0.18em] text-pedra-400 hover:text-bronze-400 transition-colors"
          >
            <FontAwesomeIcon icon={faArrowLeft} className="text-xs" />
            Voltar ao Início
          </Link>

          <a
            href="/curriculo.pdf"
            download
            className="inline-flex items-center gap-2 bg-bronze-500 hover:bg-bronze-400 text-carvao-900 font-jetbrains text-xs uppercase tracking-[0.14em] px-6 py-3 transition-colors cursor-pointer"
          >
            Baixar PDF do Currículo <FontAwesomeIcon icon={faDownload} className="text-xs" />
          </a>
        </div>

        {/* Diagramação Executiva Mineral do Currículo */}
        <article className="max-w-4xl mx-auto my-16 border border-hairline-dark bg-carvao-800 p-8 sm:p-14">
          {/* Cabeçalho */}
          <header className="border-b border-hairline-dark pb-8">
            <span className="font-jetbrains text-xs uppercase tracking-[0.18em] text-bronze-500 block mb-2">
              Desenvolvedor Front-end & Full-stack
            </span>
            <h1 className="font-cormorant text-5xl sm:text-7xl font-medium text-white tracking-tight">
              Pedro Gabriel Santos
            </h1>
            <p className="font-jetbrains text-xs text-pedra-400 uppercase tracking-widest mt-3">
              Olinda / Recife — PE · pedrogsantosdev@outlook.com · github.com/pedrosantosdev08
            </p>
          </header>

          {/* Resumo Profissional */}
          <section className="py-8 border-b border-hairline-dark">
            <h2 className="font-jetbrains text-xs uppercase tracking-[0.18em] text-bronze-500 mb-3">
              Resumo Profissional
            </h2>
            <p className="font-hanken-grotesk text-base sm:text-lg text-pedra-400 leading-relaxed">
              Estudante do 6º período de Sistemas de Informação na UNINASSAU com sólido domínio em desenvolvimento frontend moderno (React, Next.js, TypeScript e Tailwind CSS) e integração de back-end (Node.js, APIs REST e Firebase). Em busca de primeira oportunidade ou estágio para aplicar rigor de arquitetura, foco em Core Web Vitals e Clean Code.
            </p>
          </section>

          {/* Formação Acadêmica */}
          <section className="py-8 border-b border-hairline-dark">
            <h2 className="font-jetbrains text-xs uppercase tracking-[0.18em] text-bronze-500 mb-6">
              Formação Acadêmica
            </h2>
            <div className="flex flex-col gap-2">
              <div className="flex flex-wrap justify-between items-baseline">
                <h3 className="font-cormorant text-2xl font-medium text-white">
                  Bacharelado em Sistemas de Informação
                </h3>
                <span className="font-jetbrains text-xs text-pedra-500 uppercase tracking-wider">
                  2023 — Previsão Dez/2027
                </span>
              </div>
              <p className="font-hanken-grotesk text-base text-pedra-400">
                UNINASSAU — Centro Universitário Maurício de Nassau (6º período)
              </p>
            </div>
          </section>

          {/* Competências Técnicas */}
          <section className="py-8 border-b border-hairline-dark">
            <h2 className="font-jetbrains text-xs uppercase tracking-[0.18em] text-bronze-500 mb-6">
              Competências Técnicas
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 font-jetbrains text-xs uppercase tracking-wider">
              <div>
                <span className="text-pedra-500 block mb-2">Interface & Front-end</span>
                <p className="text-marmore-100 font-hanken-grotesk text-sm">
                  React 19, Next.js (App Router), TypeScript, Tailwind CSS v4, GSAP, Zustand, HTML5 Semântico, WCAG 2.2 (Acessibilidade).
                </p>
              </div>
              <div>
                <span className="text-pedra-500 block mb-2">Servidor & Dados</span>
                <p className="text-marmore-100 font-hanken-grotesk text-sm">
                  Node.js, Express, Fastify, APIs RESTful, Firebase, PostgreSQL, Docker, Git & GitHub.
                </p>
              </div>
            </div>
          </section>

          {/* Projetos em Destaque */}
          <section className="pt-8">
            <h2 className="font-jetbrains text-xs uppercase tracking-[0.18em] text-bronze-500 mb-6">
              Projetos & Portfólio em Destaque
            </h2>
            <div className="flex flex-col gap-6">
              <div>
                <div className="flex justify-between items-baseline">
                  <h3 className="font-cormorant text-xl text-white font-medium">CronoStudy (EdTech SaaS)</h3>
                  <span className="font-jetbrains text-xs text-pedra-500">2025</span>
                </div>
                <p className="font-hanken-grotesk text-sm text-pedra-400 mt-1">
                  Plataforma para gestão inteligente de cronogramas de estudo construída com Next.js, TypeScript e Tailwind CSS.
                </p>
              </div>

              <div>
                <div className="flex justify-between items-baseline">
                  <h3 className="font-cormorant text-xl text-white font-medium">PhysioMonitoring (SaaS Saúde)</h3>
                  <span className="font-jetbrains text-xs text-pedra-500">2025</span>
                </div>
                <p className="font-hanken-grotesk text-sm text-pedra-400 mt-1">
                  Gestão clínica e prontuário digital para fisioterapeutas com Next.js e Firebase.
                </p>
              </div>

              <div>
                <div className="flex justify-between items-baseline">
                  <h3 className="font-cormorant text-xl text-white font-medium">Smart City Sensor API (DevOps)</h3>
                  <span className="font-jetbrains text-xs text-pedra-500">2024</span>
                </div>
                <p className="font-hanken-grotesk text-sm text-pedra-400 mt-1">
                  API em Node.js de alta vazão para telemetria de sensores urbanos com instrumentação Prometheus.
                </p>
              </div>
            </div>
          </section>
        </article>
      </main>
    </>
  );
}
