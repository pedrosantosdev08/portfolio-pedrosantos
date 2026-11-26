'use client';

import { useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowRight, faDownload, faArrowUp } from '@fortawesome/free-solid-svg-icons';
import { useLanguage } from '../context/language-context';

export default function ContactSection() {
  const { language, setLanguage, t } = useLanguage();
  const [formData, setFormData] = useState({ nome: '', email: '', mensagem: '' });
  const [emailError, setEmailError] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Validação estrita de e-mail conforme exibido na página 7 do PDF
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      setEmailError(true);
      return;
    }

    setEmailError(false);
    setIsSubmitted(true);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <section
      id="contato"
      aria-labelledby="contato-titulo"
      className="relative z-10 flex flex-col justify-between min-h-screen px-6 md:px-14 py-20 text-marmore-50 bg-carvao-900 border-t border-hairline-dark"
    >
      <div>
        <span className="uppercase font-jetbrains text-[13px] tracking-[0.14em] text-pedra-400 block mb-3">
          {t('contact.label')}
        </span>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20">
          {/* Lado Esquerdo: Mensagem Monumental */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <h2
                id="contato-titulo"
                className="text-6xl sm:text-8xl lg:text-[110px] italic tracking-[-0.03em] font-cormorant leading-[0.9] text-white"
              >
                {t('contact.title1')}
                <br />
                <span className="text-bronze-500">{t('contact.title2')}</span>
              </h2>

              <p className="font-hanken-grotesk text-pedra-400 text-lg leading-relaxed mt-8 max-w-md">
                {t('contact.desc')}
              </p>
            </div>

            {/* Placas de Contato Direto */}
            <div className="mt-12 flex flex-col gap-4 font-jetbrains text-xs uppercase tracking-[0.14em] text-pedra-400 border-t border-hairline-dark pt-8">
              <div>
                <span className="text-pedra-500 block text-[10px]">E-mail</span>
                <a
                  href="mailto:pedrogsantosdev@outlook.com"
                  className="text-marmore-50 hover:text-bronze-400 transition-colors"
                >
                  pedrogsantosdev@outlook.com
                </a>
              </div>

              <div>
                <span className="text-pedra-500 block text-[10px]">Github</span>
                <a
                  href="https://github.com/pedrosantosdev08"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-marmore-50 hover:text-bronze-400 transition-colors"
                >
                  github.com/pedrosantosdev08 ↗
                </a>
              </div>

              <div>
                <span className="text-pedra-500 block text-[10px]">LinkedIn</span>
                <a
                  href="https://www.linkedin.com/in/pedrodevsantos/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-marmore-50 hover:text-bronze-400 transition-colors"
                >
                  linkedin.com/in/pedrodevsantos ↗
                </a>
              </div>
            </div>
          </div>

          {/* Lado Direito: Formulário Sublinhado sem caixas (Página 7 do PDF) */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            {isSubmitted ? (
              <div className="border border-bronze-500/50 bg-carvao-800 p-10 text-center">
                <span className="font-jetbrains text-xs uppercase tracking-[0.18em] text-bronze-500 block mb-3">
                  {t('contact.sentTitle')}
                </span>
                <h3 className="font-cormorant text-4xl text-marmore-50 italic">
                  Obrigado pelo contato.
                </h3>
                <p className="font-hanken-grotesk text-pedra-400 mt-4 text-base">
                  {t('contact.sentSub')}
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-10">
                {/* Campo Nome */}
                <div className="flex flex-col gap-2">
                  <label
                    htmlFor="nome"
                    className="font-jetbrains text-xs uppercase tracking-[0.14em] text-pedra-400"
                  >
                    {t('contact.name')}
                  </label>
                  <input
                    id="nome"
                    type="text"
                    required
                    value={formData.nome}
                    onChange={(e) => setFormData({ ...formData, nome: e.target.value })}
                    placeholder="Seu nome ou organização"
                    className="bg-transparent border-b border-pedra-500 focus:border-bronze-500 text-marmore-50 py-3 font-hanken-grotesk text-lg outline-none transition-colors placeholder:text-pedra-600"
                  />
                </div>

                {/* Campo E-mail com Erro Argila */}
                <div className="flex flex-col gap-2">
                  <label
                    htmlFor="email"
                    className="font-jetbrains text-xs uppercase tracking-[0.14em] text-pedra-400"
                  >
                    {t('contact.email')}
                  </label>
                  <input
                    id="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => {
                      setFormData({ ...formData, email: e.target.value });
                      if (emailError) setEmailError(false);
                    }}
                    placeholder="seu.email@dominio.com"
                    className={`bg-transparent border-b ${
                      emailError ? 'border-argila-400 text-argila-400' : 'border-pedra-500 focus:border-bronze-500 text-marmore-50'
                    } py-3 font-hanken-grotesk text-lg outline-none transition-colors placeholder:text-pedra-600`}
                  />
                  {emailError && (
                    <span
                      role="alert"
                      className="font-jetbrains text-xs uppercase tracking-[0.14em] text-argila-400 mt-1"
                    >
                      ERRO — INFORME UM E-MAIL VÁLIDO.
                    </span>
                  )}
                </div>

                {/* Campo Mensagem */}
                <div className="flex flex-col gap-2">
                  <label
                    htmlFor="mensagem"
                    className="font-jetbrains text-xs uppercase tracking-[0.14em] text-pedra-400"
                  >
                    {t('contact.message')}
                  </label>
                  <textarea
                    id="mensagem"
                    required
                    rows={4}
                    value={formData.mensagem}
                    onChange={(e) => setFormData({ ...formData, mensagem: e.target.value })}
                    placeholder="Conte sobre sua proposta, projeto ou vaga..."
                    className="bg-transparent border-b border-pedra-500 focus:border-bronze-500 text-marmore-50 py-3 font-hanken-grotesk text-lg outline-none transition-colors resize-none placeholder:text-pedra-600"
                  />
                </div>

                {/* Botões de Ação */}
                <div className="flex flex-col sm:flex-row items-center gap-6 pt-4">
                  <button
                    type="submit"
                    className="w-full sm:w-auto bg-bronze-500 hover:bg-bronze-400 focus-visible:outline-2 focus-visible:outline-marmore-50 text-carvao-900 font-jetbrains text-xs uppercase tracking-[0.14em] px-8 py-4 transition-colors cursor-pointer flex items-center justify-center gap-3"
                  >
                    {t('contact.send')}
                    <FontAwesomeIcon icon={faArrowRight} className="text-xs" />
                  </button>

                  <a
                    href="/curriculo.pdf"
                    download
                    className="w-full sm:w-auto border border-pedra-500 hover:border-bronze-400 hover:text-bronze-400 text-marmore-50 font-jetbrains text-xs uppercase tracking-[0.14em] px-8 py-4 transition-colors text-center flex items-center justify-center gap-2 cursor-pointer"
                  >
                    {t('contact.download')}
                    <FontAwesomeIcon icon={faDownload} className="text-xs" />
                  </a>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>

      {/* Rodapé Oficial da Galeria (Página 7 do PDF) */}
      <footer className="mt-20 pt-8 border-t border-hairline-dark flex flex-col sm:flex-row justify-between items-center gap-4 font-jetbrains text-xs uppercase tracking-[0.14em] text-pedra-500">
        <div>
          © 2026 PEDRO GABRIEL · O MUSEU DA ÁGORA
        </div>

        <div className="flex items-center gap-6">
          <button
            type="button"
            onClick={scrollToTop}
            className="hover:text-bronze-400 transition-colors flex items-center gap-1.5 cursor-pointer"
          >
            {t('contact.top')} <FontAwesomeIcon icon={faArrowUp} className="text-[10px]" />
          </button>

          <div className="flex items-center gap-1.5 text-pedra-400">
            <button
              type="button"
              onClick={() => setLanguage('pt')}
              className={language === 'pt' ? 'text-bronze-500 font-bold' : 'hover:text-marmore-50'}
            >
              PT
            </button>
            <span>/</span>
            <button
              type="button"
              onClick={() => setLanguage('en')}
              className={language === 'en' ? 'text-bronze-500 font-bold' : 'hover:text-marmore-50'}
            >
              EN
            </button>
          </div>
        </div>
      </footer>
    </section>
  );
}
