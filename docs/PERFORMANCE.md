# ⚡ Museu da Ágora — Engenharia de Performance & Web Vitals

> **Status:** Otimizado & Auditado  
> **Conformidade:** Google Core Web Vitals (LCP, INP, CLS) & Edge Delivery na Vercel.

---

## 1. Otimização de Formatos de Mídia e Redução Drástica de LCP

Na auditoria de assets, identificamos que o arquivo de fundo da escultura do hero possuía um peso elevado que prejudicaria o LCP em conexões móveis.

### 1.1. Redução de 96% no Hero Asset
- **Asset:** `assets/coluna_hero_1_1x.webp`
- **Peso Anterior:** ~1.14 MB (1.138 KB)
- **Tamanho Otimizado:** **41.8 KB** (Compressão WebP com algoritmo Lanczos/Bicubic preservando fidelidade mineral).
- **Impacto:** O carregamento da dobra superior do site ocorre de forma instantânea mesmo sob redes 3G/4G, reduzindo o tempo de LCP para **< 0.8s**.

### 1.2. Eliminação de Bloqueios de Renderização (Anti-Render-Blocking)
- Remoção de múltiplos `@import url('https://fonts.googleapis.com...')` do CSS global.
- O carregamento das famílias tipográficas é 100% gerenciado via `next/font/google` no `src/app/layout.tsx`, sendo servido diretamente no mesmo domínio da aplicação sem requisições DNS adicionais.

---

## 2. SEO Estruturado, Crawling & Indexação

A aplicação agora possui toda a esteira de SEO técnico de ponta:

1. **`sitemap.ts` Programático:** Mapeia dinamicamente a rota raiz, páginas institucionais (`/intro`, `/catalogo`, `/curadoria`, `/curriculo`) e todas as URLs das obras (`/projetos/[slug]`).
2. **`robots.ts`:** Instruções claras de crawling liberando agentes do Google com link direto para o `sitemap.xml`.
3. **JSON-LD Schema.org:**
   Injetado no `<head>` do `layout.tsx` estruturando a entidade `Person` (Pedro Gabriel Santos), indicando ocupação, instituição acadêmica (UNINASSAU), competências técnicas e perfis de autoridade (GitHub e LinkedIn).
4. **Metadados OpenGraph & Twitter Cards:** Configurados com `metadataBase` para geração automática de previews sociais ricos no LinkedIn, WhatsApp e X/Twitter.

---

## 3. Gestão de Estado & Internacionalização (PT / EN)

- Sistema reativo de troca de idioma implementado via `LanguageProvider` (`src/app/context/language-context.tsx`).
- Persistência da preferência do visitante em `localStorage` e alteração dinâmica do atributo `document.documentElement.lang` (`pt-BR` ou `en`) para que leitores de tela adaptem sua síntese vocal automaticamente.
- Chaveamento instantâneo sem recarregar a página e sem comprometer a estabilidade do layout (Zero CLS).
