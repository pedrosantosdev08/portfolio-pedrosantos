import Header from "./components/header";
import coluna from "../../assets/coluna_hero_1_1x.webp";
import Image from "next/image";
import ButtonPrimary, { ButtonSecundary } from "./components/button";


export default function Home() {
  return (
    <>
      <Header />

      <main className="relative min-h-screen overflow-hidden bg-[#171715]">
        {/* Background */}
        <div className="absolute inset-0 z-0">
          <Image src={coluna} alt="" fill priority className="object-center" />
        </div>

        {/* Hero */}
        <section className="relative z-10 flex min-h-screen flex-col text-pedra-400">
          {/* Hero centralizado verticalmente */}
          <div className="my-auto ml-[10%] max-w-xl flex flex-col gap-6">
            <span className="text-xs uppercase tracking-widest font-jetbrains text-white">
              &bull; Disponível para a primeira oportunidade
            </span>

            <h1 className="font-cormorant text-[122px] leading-[0.85] text-white">
              Pedro <br />
              <span className="text-bronze-500 italic">Santos.</span>
            </h1>

            <h2 className="font-cormorant text-white text-xl ">
              Desenvolvedor Front-end
            </h2>

            <p className="font-cormorant text-xl">
              Interfaces com intenção.
              <br />
              Desenvolvimento com critério.
            </p>

            <div className="flex gap-4">
              <ButtonPrimary conteudo="Vamos conversar"/>
              <ButtonSecundary conteudo="Ver projetos"/>
            </div>
          </div>

          {/* Informações inferiores */}
          <div className="mt-auto flex items-end justify-between text-white p-8 font-jetbrains">
            <nav aria-label="Redes sociais" className="flex gap-4">
              <a href="https://github.com/" className="hover:text-bronze-400">
                Github
              </a>
              <a href="https://linkedin.com/">Linkedin</a>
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
