import Link from 'next/link';
import Header from '../components/header';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowRight, faArrowLeft } from '@fortawesome/free-solid-svg-icons';

export const metadata = {
  title: "Curadoria & Manifesto | O Museu da Ágora",
  description: "A visão de desenvolvimento, engenharia de software e princípios arquiteturais de Pedro Santos.",
};

export default function CuradoriaPage() {
  return (
    <>
      <Header />

      <main className="min-h-screen bg-carvao-900 text-marmore-50 px-6 md:px-14 py-12">
        {/* Retorno */}
        <div className="pb-8 border-b border-hairline-dark">
          <Link
            href="/#sobre"
            className="inline-flex items-center gap-3 font-jetbrains text-xs uppercase tracking-[0.18em] text-pedra-400 hover:text-bronze-400 transition-colors"
          >
            <FontAwesomeIcon icon={faArrowLeft} className="text-xs" />
            Voltar à Página Inicial
          </Link>
        </div>

        {/* Título Monumental */}
        <header className="py-16 border-b border-hairline-dark">
          <span className="font-jetbrains text-xs uppercase tracking-[0.18em] text-bronze-500 block mb-3">
            Manifesto & Trajetória
          </span>
          <h1 className="font-cormorant text-6xl sm:text-8xl lg:text-[110px] italic tracking-tight text-white leading-tight">
            A Curadoria
          </h1>
          <p className="font-hanken-grotesk text-xl text-pedra-400 max-w-2xl mt-4 leading-relaxed">
            Por que um museu? O desenvolvimento web como construção duradoura, onde performance, clareza arquitetural e beleza não se anulam.
          </p>
        </header>

        {/* Ensaios e Princípios */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 py-16">
          <div className="lg:col-span-8 flex flex-col gap-12">
            <article className="flex flex-col gap-4">
              <span className="font-jetbrains text-xs uppercase tracking-[0.18em] text-pedra-500">
                01 — A Rejeição ao Efêmero
              </span>
              <h2 className="font-cormorant text-4xl sm:text-5xl font-medium text-white">
                Fugindo dos templates e do código descartável
              </h2>
              <p className="font-hanken-grotesk text-lg text-pedra-400 leading-relaxed">
                Grande parte da web atual tornou-se homogênea: designs baseados em templates pré-fabricados, interfaces saturadas de estímulos visuais desnecessários e dependências infladas que sacrificam a experiência do usuário. 
              </p>
              <p className="font-hanken-grotesk text-lg text-pedra-400 leading-relaxed">
                Inspirar este portfólio no <strong>Museu da Ágora</strong> significa assumir um compromisso com o que é sóbrio, intencional e resistente ao tempo. Cada decisão — do peso das fontes serifadas ao contraste rigoroso das cores — foi pensada para demonstrar rigor estético e maturidade técnica.
              </p>
            </article>

            <article className="flex flex-col gap-4 border-t border-hairline-dark pt-8">
              <span className="font-jetbrains text-xs uppercase tracking-[0.18em] text-pedra-500">
                02 — A Engenharia Invisível
              </span>
              <h2 className="font-cormorant text-4xl sm:text-5xl font-medium text-white">
                O que não se vê sustenta o que se admira
              </h2>
              <p className="font-hanken-grotesk text-lg text-pedra-400 leading-relaxed">
                Assim como as colunas gregas ocultavam cálculos precisos de entasis para parecerem retas ao olho humano, uma aplicação moderna deve ocultar a complexidade de sua infraestrutura.
              </p>
              <p className="font-hanken-grotesk text-lg text-pedra-400 leading-relaxed">
                O uso de <strong>React Server Components (RSC)</strong>, orquestração de animações em camadas GPU com <strong>GSAP</strong>, tipagem estrita com TypeScript e conformidade radical com a <strong>WCAG 2.2</strong> garantem que o site carregue instantaneamente, respeite leitores de tela e permaneça estável sob qualquer dispositivo.
              </p>
            </article>

            <article className="flex flex-col gap-4 border-t border-hairline-dark pt-8">
              <span className="font-jetbrains text-xs uppercase tracking-[0.18em] text-pedra-500">
                03 — A Jornada na UNINASSAU
              </span>
              <h2 className="font-cormorant text-4xl sm:text-5xl font-medium text-white">
                Sistemas de Informação & Olinda
              </h2>
              <p className="font-hanken-grotesk text-lg text-pedra-400 leading-relaxed">
                Atualmente no 6º período de Sistemas de Informação na UNINASSAU (conclusão prevista para dezembro de 2027), combino a teoria de algoritmos, redes e arquitetura de dados com a prática diária de construir produtos digitais para o mundo real.
              </p>
            </article>
          </div>

          {/* Lateral de Destaque */}
          <aside className="lg:col-span-4 flex flex-col gap-8">
            <div className="border border-hairline-dark bg-carvao-800 p-8">
              <span className="font-jetbrains text-xs uppercase tracking-[0.18em] text-bronze-500 block mb-4">
                Ficha Curatorial
              </span>
              <dl className="flex flex-col gap-4 font-jetbrains text-xs uppercase tracking-[0.14em]">
                <div>
                  <dt className="text-pedra-500 text-[10px]">Desenvolvedor</dt>
                  <dd className="text-marmore-50 mt-1">Pedro Gabriel Santos</dd>
                </div>
                <div>
                  <dt className="text-pedra-500 text-[10px]">Origem</dt>
                  <dd className="text-marmore-50 mt-1">Olinda / Recife — Brasil</dd>
                </div>
                <div>
                  <dt className="text-pedra-500 text-[10px]">Foco Primário</dt>
                  <dd className="text-marmore-50 mt-1">Front-end & Full-stack</dd>
                </div>
                <div>
                  <dt className="text-pedra-500 text-[10px]">Status</dt>
                  <dd className="text-bronze-500 mt-1">Disponível para Oportunidades</dd>
                </div>
              </dl>
            </div>

            <div className="border border-hairline-dark bg-carvao-800 p-8">
              <h3 className="font-cormorant text-2xl text-marmore-50 mb-3 italic">
                Pronto para construir juntos?
              </h3>
              <p className="font-hanken-grotesk text-sm text-pedra-400 mb-6">
                Estou aberto para conversar sobre vagas de estágio, posições júnior ou projetos desafiadores.
              </p>
              <Link
                href="/#contato"
                className="inline-flex items-center justify-between w-full bg-bronze-500 hover:bg-bronze-400 text-carvao-900 font-jetbrains text-xs uppercase tracking-[0.14em] px-6 py-3 transition-colors"
              >
                <span>Iniciar Diálogo</span>
                <FontAwesomeIcon icon={faArrowRight} className="text-xs" />
              </Link>
            </div>
          </aside>
        </section>
      </main>
    </>
  );
}
