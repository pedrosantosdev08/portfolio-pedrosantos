# 🏛️ Museu da Ágora — Arquitetura de Software & Frontend

> **Versão:** 1.1.0  
> **Status:** Ativo  
> **Stack Base:** Next.js (App Router), React 19, TypeScript 5, Tailwind CSS v4, GSAP / @gsap/react.

---

## 1. Visão Geral e Filosofia Arquitetural

A arquitetura do portfólio **"O Museu da Ágora"** une estética clássica com engenharia de software de ponta.

A aplicação é organizada como uma galeria contínua:
1. **Server-First by Default (RSC):** Quase todas as rotas e componentes estruturais operam em React Server Components, garantindo zero overhead de bundle para páginas como `/catalogo`, `/curadoria`, `/curriculo` e `/projetos/[slug]`.
2. **Ilhas de Interatividade com GSAP:** Apenas as timelines de animação (carrossel da galeria, preloader da introdução) utilizam `'use client'` e o hook `@gsap/react`.
3. **Single Source of Truth para Obras:** Todo o catálogo técnico de projetos é centralizado em `src/content/projects.ts`, alimentando dinamicamente o carrossel, o catálogo em grade e as páginas de detalhe estático (`generateStaticParams`).

---

## 2. Topologia de Rotas da Aplicação

```text
src/app/
├── layout.tsx                     # Root Layout: metadados, fontes oficiais e skip-link
├── globals.css                    # Setup Tailwind v4, @theme e resets
├── page.tsx                       # Página inicial (Hero + Sobre + Galeria GSAP + Contato)
├── not-found.tsx                  # 404 temático (Peça não encontrada)
├── intro/                         # Página 1 do PDF: Preloader e entrada da Ágora
│   └── page.tsx
├── catalogo/                      # Visão em grade completa de todas as peças (Galeria / Catálogo)
│   └── page.tsx
├── curadoria/                     # Manifesto conceitual, formação UNINASSAU e visão técnica
│   └── page.tsx
├── curriculo/                     # Visualização web de alto padrão do currículo profissional
│   └── page.tsx
├── projetos/[slug]/               # Página 6 do PDF: Ficha técnica profunda de cada obra
│   └── page.tsx
└── components/                    # Componentes modulares
    ├── header.tsx                 # Header com logo coluna e navegação
    ├── button.tsx                 # Botões primário e secundário de estilo mineral
    ├── gallery-section.tsx        # Carrossel horizontal orquestrado com GSAP
    └── contact-section.tsx        # Formulário sublinhado e encerramento
```

---

## 3. Estratégia de Animação com GSAP no React 19

Para evitar vazamentos de memória e garantir compatibilidade estrita com o Strict Mode do React 19:
- O registro de animações é encapsulado no hook `useGSAP()` com propriedade `scope`.
- Curvas de easing padronizadas: `power3.out` para entradas e transições de carrossel; `power2.inOut` para barras de progresso.
- Toda animação é desativada ou acelerada quando a mídia `prefers-reduced-motion: reduce` é detectada.
