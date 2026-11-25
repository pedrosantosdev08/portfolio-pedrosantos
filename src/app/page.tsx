import Header from "./components/header";
import coluna from "../../assets/coluna_hero_1_1x.webp";
import Image from "next/image";
import ButtonPrimary, { ButtonSecundary } from "./components/button";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowTurnUp } from "@fortawesome/free-solid-svg-icons";

export default function Home() {
  return (
    <>
      <Header />

      <main className="relative h-[calc(100dvh-6rem)] bg-[#171715]">
        <div className="absolute inset-0 z-0">
          <Image src={coluna} alt="" fill priority className="object-center " />
        </div>

        <section className="relative z-10 flex h-full flex-col text-pedra-400 ">
          <div className="my-auto ml-[10%] max-w-xl flex flex-col gap-6">
            <span className="text-xs uppercase tracking-widest font-jetbrains text-white">
              &bull; Disponível para a primeira oportunidade
            </span>

            <h1 className="font-cormorant text-6xl sm:text-8xl lg:text-[122px] leading-[0.85] tracking-wider text-white">
              Pedro
              <br />
              <span className="text-bronze-500 italic">Santos.</span>
            </h1>

            <h2 className="font-cormorant text-white text-xl">
              Desenvolvedor Front-end
            </h2>

            <p className="font-cormorant text-xl">
              Interfaces com intenção.
              <br />
              Desenvolvimento com critério.
            </p>

            <div className="flex gap-4">
              <ButtonPrimary conteudo="Vamos conversar" />
              <ButtonSecundary conteudo="Ver projetos" />
            </div>
          </div>

          <div className="mt-auto flex items-end justify-between text-white p-8 font-jetbrains text-[12px]">
            <nav aria-label="Redes sociais" className="flex gap-4">
              <a
                href="https://github.com/pedrosantosdev08"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-bronze-400"
              >
                Github <FontAwesomeIcon icon={faArrowTurnUp} />
              </a>

              <a
                href="https://www.linkedin.com/in/pedrodevsantos/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-bronze-400"
              >
                Linkedin <FontAwesomeIcon icon={faArrowTurnUp} />
              </a>
            </nav>

            <div>
              <span className="text-xs uppercase">Explore a exposição</span>
            </div>

            <div>
              <p>I. O início de uma construção</p>

              <ul className="flex gap-2">
                <li>Mármore</li>
                <li>&bull; Intenção</li>
                <li>&bull; Código</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Sobre */}
        <section
          id="sobre"
          aria-labelledby="sobre-titulo"
          className="relative z-10 flex h-screen px-10 py-20 text-pedra-600 bg-marmore-50"
        >
          {/* Introdução */}
          <div className="flex flex-col justify-between items-start">
            <div>
              <p className="uppercase font-jetbrains text-[13px] tracking-[0.14em]">I - Sobre</p>
              <h2 id="sobre-titulo" className=" text-carvao-900 text-[134px] italic tracking-[0.03em] font-cormorant">
                Quem Constrói
              </h2>
            </div>

            <div className="uppercase font-jetbrains text-[13px] tracking-[0.14em]">
              <p>Olinda - Pernambuco</p>
              <p>Uninassau &bull; 6º período</p>
            </div>
          </div>

          {/* Apresentação */}
          <div className="flex flex-col">
            <div className=" pb-20">
              <article className="flex gap-6 border-t border-t-marmore-300 px-3 py-6" >
                <span aria-hidden="true" className="text-2xl text-bronze-400">I</span>
                <div>
                  <h3 className="uppercase font-jetbrains text-[13px] tracking-[0.14em]">Quem sou</h3>
                  <p className="text-carvao-900 font-hanken-grotesk text-[20px]">
                    Tenho 21 anos, curso Sistemas de Informação na UNINASSAU e estou
                    buscando minha primeira vaga ou estágio em desenvolvimento.
                  </p>
                </div>
              </article>

              <article className="flex gap-6 border-t border-t-marmore-300 p-3">
                <span aria-hidden="true" className="text-2xl text-bronze-400">II</span>
                <div>
                  <h3 className="uppercase font-jetbrains text-[13px] tracking-[0.14em]">O que faço</h3>
                  <p className="text-carvao-900 font-hanken-grotesk text-[20px]">
                    Construo interfaces com React, Next.js e TypeScript e as conecto
                    a back-ends em Node.js e Firebase.
                  </p>
                </div>
              </article >

              <article className="flex gap-6 border-t border-t-marmore-300 p-3">
                <span aria-hidden="true" className="text-2xl text-bronze-400">III</span>
                <div>
                  <h3 className="uppercase font-jetbrains text-[13px] tracking-[0.14em]">O que busco</h3>
                  <p className="text-carvao-900 font-hanken-grotesk text-[20px]">
                    Uma equipe onde eu possa aprender com código real e contribuir
                    com o que já sei.
                  </p>
                </div>
              </article>

            </div>
            {/* Competências */}
            <div className="flex flex-col gap-10 border-t border-t-carvao-900">

              <div className="flex gap-10 items-center">
                <h3 className="uppercase font-jetbrains text-[13px] tracking-[0.14em]">Interface</h3>
                <ul className="flex gap-6 text-2xl text-carvao-900">
                  <li>React</li>
                  &bull;
                  <li>Next.js</li>
                  &bull;
                  <li>TypeScript</li>
                  &bull;
                  <li>Tailwind CSS</li>
                  &bull;
                  <li>Zustand</li>
                </ul>
              </div>

              <div className="flex gap-10 items-center border-t border-t-marmore-300">
                <h3 className="uppercase font-jetbrains text-[13px] tracking-[0.14em]">Servidor</h3>
                <ul className="flex gap-6 text-2xl text-carvao-900">
                  <li>Node.js</li>
                  &bull;
                  <li>APIs REST</li>
                  &bull;
                  <li>Firebase</li>
                </ul>
              </div>
              
              <div className="flex gap-10 items-center border-t border-t-marmore-300">
                <h3 className="uppercase font-jetbrains text-[13px] tracking-[0.14em]">Em estudo</h3>
                <ul className="flex gap-6 text-2xl text-carvao-900">
                  <li>Arquitetura web</li>
                  &bull;
                  <li>Decisões técnicas</li>
                </ul>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
