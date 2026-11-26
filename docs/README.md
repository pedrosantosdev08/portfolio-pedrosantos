# 🏛️ Museu da Ágora — Hub Central de Documentação

Bem-vindo à documentação oficial de engenharia, arquitetura, design e acessibilidade do portfólio **Pedro Santos — O Museu da Ágora**.

Este repositório documenta tanto o conceito visual de galeria contemporânea quanto as decisões arquiteturais da stack (Next.js App Router, React 19, TypeScript, Tailwind CSS v4, GSAP e WCAG 2.2).

---

## 📚 Guias Disponíveis

| Documento | Foco Principal | Principais Tópicos |
|---|---|---|
| [**Arquitetura de Software**](./ARCHITECTURE.md) | Engenharia & Rotas | App Router, Server Components vs Client Components, rotas (`/intro`, `/projetos/[slug]`, `/catalogo`, `/curadoria`, `/curriculo`), GSAP e dados em `src/content/`. |
| [**Performance & Web Vitals**](./PERFORMANCE.md) | Otimização & Métricas | Metas de LCP (≤ 1.2s), INP (≤ 50ms) e CLS (0.000); carregamento de `next/font`, AVIF/WebP e GPU offloading no GSAP. |
| [**Design System & UI/UX**](./DESIGN_SYSTEM.md) | Direção de Arte & Telas | Telas oficiais baseadas no preview em PDF, paleta 60/30/8/2, escala de Fibonacci, botões monolíticos e formulário mineral. |
| [**Acessibilidade (a11y)**](./ACCESSIBILITY.md) | Inclusão & WCAG 2.2 | Matriz de contrastes laboratoriais (AA e AAA), `prefers-reduced-motion`, semântica HTML5 e navegação por teclado. |
| [**Padrões de Engenharia**](./ENGINEERING_STANDARDS.md) | Qualidade de Código | TypeScript estrito, patterns React 19, hooks `useGSAP()` com escopo e convenções de commit. |
| [**Roadmap de Entrega**](./ROADMAP.md) | Planejamento Tático | Fases de desenvolvimento, telas implementadas e próximas expansões imersivas. |

---

## 🏛️ Sitemap & Telas do Museu

1. **`/` (Salão Principal):**
   - **Hero:** Escultura da coluna dórica, tipografia monumental em `Cormorant Garamond`, subtítulo de posicionamento e CTAs.
   - **Seção I — Quem Constrói (Sobre):** Salão invertido em mármore `#F1ECE3`, contraste com `bronze-700`, artigos I, II e III e competências técnicas.
   - **Seção II — A Galeria:** Carrossel horizontal interativo com **GSAP**, filtros por categoria e cartões de pedestais com badges monocromáticos.
   - **Seção III — Contato / O Ateliê:** Formulário sublinhado sem caixas, tratamento de erro em terracota argila (`#C4725A`), canais diretos e rodapé solene.
2. **`/intro` (Entrada / Preloader):** Tela de boas-vindas com barra de carregamento GSAP e fases da construção da Ágora.
3. **`/projetos/[slug]` (Visão Detalhada da Obra):** Página dedicada a cada projeto com divisão analítica de Problema, Solução, Destaques, Stack e links.
4. **`/catalogo` (Visão em Grade Monumental):** Visão completa de todas as peças expostas lado a lado para consulta ágil de recrutadores.
5. **`/curadoria` (Manifesto & Trajetória):** Espaço reflexivo sobre as decisões de engenharia, filosofia de desenvolvimento e formação na UNINASSAU.
6. **`/curriculo` (Resume View Executivo):** Versão digital responsiva do currículo de Pedro Santos diagramada com a elegância mineral do museu.
7. **`/_not-found` (Peça Não Encontrada):** Página 404 temática estruturada com pedestal vazio e ficha de peça fora de exposição.
