import Image from "next/image";
import Link from "next/link";
import coluna from "../../assets/notfound-image.avif";

export default function NotFound() {
  return (
    <main className="relative isolate flex min-h-svh flex-col overflow-hidden bg-carvao-900 text-marmore-50">
      {/* Fundo: a coluna à direita, com um véu liso para garantir leitura do texto */}
      <div aria-hidden className="absolute inset-0 -z-10">
        <Image
          src={coluna}
          alt=""
          fill
          priority
          sizes="100vw"
          placeholder="blur"
          className="object-cover object-[70%_center]"
        />
        <div className="absolute inset-0 bg-carvao-900/60" />
      </div>

      <header className="px-5 py-6 md:px-14 md:py-8">
        <Link
          href="/"
          className="font-mono text-xs uppercase tracking-[0.14em] transition-colors hover:text-bronze-400 focus-visible:outline focus-visible:outline-offset-4 focus-visible:outline-[#F1ECE3]"
        >
          Pedro Santos
        </Link>
      </header>

      <section className="mt-auto grid gap-10 px-5 pb-10 md:grid-cols-12 md:px-14 md:pb-14">
        <div className="md:col-span-8">
          <p className="mb-6 font-mono text-xs uppercase tracking-[0.14em] text-pedra-400">
            Erro 404
          </p>

          <h1 className="font-cormorant text-[clamp(3rem,8vw,7.5rem)] font-medium leading-[0.9] tracking-[-0.03em]">
            <span className="block">Peça</span>
            <em className="block italic">não encontrada</em>
          </h1>

          <p className="mt-8 max-w-[52ch] text-lg leading-relaxed text-marmore-50/85">
            O endereço que você tentou abrir não existe ou foi movido. Volte ao
            início ou veja as peças da galeria.
          </p>

          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <Link
              href="/"
              className="inline-flex h-14 items-center justify-center bg-bronze-500 px-8 font-mono text-xs uppercase tracking-[0.14em] text-carvao-900 transition-colors hover:bg-[#F1ECE3] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F1ECE3]"
            >
              Voltar ao início
            </Link>
            <Link
              href="/#projetos"
              className="inline-flex h-14 items-center justify-center border border-pedra-400 px-8 font-mono text-xs uppercase tracking-[0.14em] transition-colors hover:border-[#C9A56B] hover:text-[#C9A56B] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F1ECE3]"
            >
              Ver projetos
            </Link>
          </div>
        </div>

        {/* Placa de museu */}
        <aside className="md:col-span-4 md:self-end md:justify-self-end">
          <dl className="grid grid-cols-[auto_1fr] gap-x-6 gap-y-2 border border-hairline-dark bg-carvao-900/70 p-5 font-mono text-[11px] uppercase leading-relaxed tracking-[0.18em] text-[#9A978F]">
            <dt>Peça</dt>
            <dd className="text-bronze-500">N.º 404</dd>
            <dt>Status</dt>
            <dd>Fora de exposição</dd>
            <dt>Endereço</dt>
            <dd>Indisponível</dd>
          </dl>
        </aside>
      </section>
    </main>
  );
}