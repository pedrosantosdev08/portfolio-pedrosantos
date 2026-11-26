'use client';

import React, { createContext, useContext, useState } from 'react';

export type Language = 'pt' | 'en';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const DICTIONARY: Record<Language, Record<string, string>> = {
  pt: {
    'nav.about': 'Sobre',
    'nav.projects': 'Projetos',
    'nav.catalog': 'Catálogo',
    'nav.curation': 'Curadoria',
    'nav.contact': 'Contato',
    'nav.resume': 'Currículo',
    'hero.badge': 'Desenvolvedor — Portfólio 2026',
    'hero.role': 'Front-end & full-stack',
    'hero.bio': 'Estudante de Sistemas de Informação em busca da primeira oportunidade. Construo interfaces e APIs com React, Next.js e TypeScript.',
    'hero.btnProjects': 'Ver Projetos →',
    'hero.btnContact': 'Contato',
    'hero.piece': 'Peça 00 · Coluna Dórica',
    'hero.material': 'Mármore · 3D com GSAP',
    'hero.scroll': 'Role para explorar',
    'about.label': 'I — Sobre',
    'about.title1': 'Quem',
    'about.title2': 'constrói',
    'about.location': 'Olinda — Pernambuco',
    'about.institution': 'Uninassau · 6º período',
    'about.art1.title': 'Quem sou',
    'about.art1.text': 'Tenho 21 anos, curso Sistemas de Informação na UNINASSAU e estou buscando minha primeira vaga ou estágio em desenvolvimento.',
    'about.art2.title': 'O que faço',
    'about.art2.text': 'Construo interfaces com React, Next.js e TypeScript e as conecto a back-ends em Node.js e Firebase.',
    'about.art3.title': 'O que busco',
    'about.art3.text': 'Uma equipe onde eu possa aprender com código real e contribuir com o que já sei.',
    'gallery.label': 'II — Projetos',
    'gallery.title': 'A Galeria',
    'gallery.desc': 'Cada projeto exposto como uma peça arqueológica contemporânea sobre o pedestal.',
    'gallery.all': 'Todos',
    'gallery.examine': 'Ver Peça',
    'contact.label': 'III — Contato',
    'contact.title1': 'Vamos',
    'contact.title2': 'conversar',
    'contact.desc': 'Estou buscando minha primeira vaga ou estágio em desenvolvimento. Escreva uma mensagem ou fale comigo diretamente pelos canais abaixo.',
    'contact.name': 'Nome',
    'contact.email': 'E-mail',
    'contact.message': 'Mensagem',
    'contact.send': 'Enviar Mensagem',
    'contact.download': 'Baixar Currículo',
    'contact.sentTitle': 'Mensagem Enviada',
    'contact.sentSub': 'Obrigado pelo contato. Responderei seu chamado assim que descer do pedestal da Ágora.',
    'contact.top': 'Voltar ao topo',
  },
  en: {
    'nav.about': 'About',
    'nav.projects': 'Projects',
    'nav.catalog': 'Catalog',
    'nav.curation': 'Curatorship',
    'nav.contact': 'Contact',
    'nav.resume': 'Resume',
    'hero.badge': 'Developer — Portfolio 2026',
    'hero.role': 'Front-end & full-stack',
    'hero.bio': 'Information Systems student seeking my first opportunity. I craft interfaces and APIs with React, Next.js, and TypeScript.',
    'hero.btnProjects': 'View Projects →',
    'hero.btnContact': 'Contact',
    'hero.piece': 'Piece 00 · Doric Column',
    'hero.material': 'Marble · 3D with GSAP',
    'hero.scroll': 'Scroll to explore',
    'about.label': 'I — About',
    'about.title1': 'Who',
    'about.title2': 'builds',
    'about.location': 'Olinda — Pernambuco, Brazil',
    'about.institution': 'Uninassau · 6th Semester',
    'about.art1.title': 'Who I am',
    'about.art1.text': 'I am 21 years old, studying Information Systems at UNINASSAU, and looking for my first internship or junior developer role.',
    'about.art2.title': 'What I do',
    'about.art2.text': 'I build accessible, high-performance interfaces with React, Next.js, and TypeScript, backed by Node.js and Firebase.',
    'about.art3.title': 'What I seek',
    'about.art3.text': 'A forward-thinking engineering team where I can learn from production-grade code and add immediate value.',
    'gallery.label': 'II — Projects',
    'gallery.title': 'The Gallery',
    'gallery.desc': 'Each project exhibited as a contemporary archaeological piece upon its pedestal.',
    'gallery.all': 'All',
    'gallery.examine': 'Examine Piece',
    'contact.label': 'III — Contact',
    'contact.title1': "Let's",
    'contact.title2': 'talk',
    'contact.desc': 'Seeking my first opportunity in software engineering. Send a note or reach out through my direct communication channels.',
    'contact.name': 'Name',
    'contact.email': 'Email',
    'contact.message': 'Message',
    'contact.send': 'Send Message',
    'contact.download': 'Download Resume',
    'contact.sentTitle': 'Message Delivered',
    'contact.sentSub': 'Thank you for reaching out. I will respond to your call shortly.',
    'contact.top': 'Back to top',
  },
};

const LanguageContext = createContext<LanguageContextType>({
  language: 'pt',
  setLanguage: () => {},
  t: (key) => key,
});

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguageState] = useState<Language>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('agora-lang') as Language;
      if (saved === 'pt' || saved === 'en') {
        return saved;
      }
    }
    return 'pt';
  });

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem('agora-lang', lang);
    document.documentElement.lang = lang === 'pt' ? 'pt-BR' : 'en';
  };

  const t = (key: string): string => {
    return DICTIONARY[language][key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
