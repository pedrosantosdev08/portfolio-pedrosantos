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

      <main className="relative h-[calc(100dvh-6rem)] overflow-hidden bg-[#171715]">
        <div className="absolute inset-0 z-0">
          <Image src={coluna} alt="" fill priority className="object-center " />
        </div>

        <section className="relative z-10 flex h-full flex-col text-pedra-400">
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
                href="https://github.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-bronze-400"
              >
                Github <FontAwesomeIcon icon={faArrowTurnUp} />
              </a>

              <a
                href="https://linkedin.com/"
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
      </main>
    </>
  );
}
