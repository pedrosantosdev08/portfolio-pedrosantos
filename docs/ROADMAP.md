# 🗺️ Museu da Ágora — Roadmap de Implementação

> **Visão de Entrega:** Plano de marcos para consolidação do portfólio no padrão Awwwards / Godly.

---

## Fase 1: Fundação & Identidade (Concluída ✅)
- [x] Configuração de fontes clássicas com `next/font`: Cormorant Garamond, Hanken Grotesk e JetBrains Mono.
- [x] Centralização da documentação viva em `/docs`.
- [x] Ajustes semânticos e estruturais na página inicial sem alterar a identidade visual.

## Fase 2: Telas Principais do Museu (Concluída ✅)
- [x] Implementação da Seção Hero (Página 2 e 3 do PDF).
- [x] Implementação da Seção Sobre "Quem Constrói" em mármore claro (Página 4 do PDF).
- [x] Implementação do Carrossel de Projetos da Galeria com **GSAP** e filtros de categoria (Página 5 do PDF).
- [x] Implementação da Seção Contato / Ateliê com validação visual em cor argila e links (Página 7 do PDF).
- [x] Implementação da rota dinâmica `/projetos/[slug]` com ficha técnica (Página 6 do PDF).
- [x] Implementação do Preloader / Entrada em `/intro` (Página 1 do PDF).

## Fase 3: Telas de Expansão Recomendadas (Em Execução 🚀)
- [x] **`/catalogo`:** Visão em grade monumental de todas as obras (alternativa direta ao carrossel).
- [x] **`/curadoria`:** Página aprofundando a trajetória, decisões de engenharia e manifesto do desenvolvedor.
- [x] **`/curriculo`:** Versão web estruturada do currículo executivo de Pedro Santos.

## Fase 4: Refinamentos Futuros & Microinterações
- [ ] Cursor personalizado em anel de bronze com modo de expansão nas capas.
- [ ] Modelo 3D interativo da coluna dórica em WebGL (Three.js/Fiber) com fallback para imagem estática.
- [ ] Alternância dinâmica completa entre idiomas Português (PT-BR) e Inglês (EN).
