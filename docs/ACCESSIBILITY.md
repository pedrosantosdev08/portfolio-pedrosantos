# ♿ Museu da Ágora — Engenharia de Acessibilidade (a11y)

> **Norma Reguladora:** Diretrizes de Acessibilidade para Conteúdo Web (**WCAG 2.2**), níveis **AA** e **AAA** em contrastes selecionados.

---

## 1. Princípios da Galeria Acessível

Uma experiência imersiva e visualmente sofisticada não pode se tornar excludente. O Museu da Ágora parte do princípio de que **estética refinada e acessibilidade radical são sinérgicas**.

Todo componente é construído sobre quatro premissas:
1. **Perceptibilidade:** Contraste tipográfico testado laboratorialmente e equivalentes textuais para obras visuais e 3D.
2. **Operabilidade:** Navegabilidade integral por teclado, atalhos de salto e controles de movimento.
3. **Compreensibilidade:** Estrutura de cabeçalhos semânticos ininterruptos e estados de foco indeléveis.
4. **Robustez:** Compatibilidade com tecnologias assistivas (NVDA, VoiceOver, leitores de tela em geral).

---

## 2. Matriz de Contraste e Validação Colorimétrica

Os contrastes foram calculados sob o algoritmo WCAG 2.2:

| Par de Elementos | Cores Envolvidas | Razão Medida | Classificação WCAG |
|---|---|---|---|
| **Texto Monumental / Fundo Escuro** | `#F1ECE3` sobre `#0F0F0E` | **16.3 : 1** | **AAA** (Excepcional) |
| **Texto Secundário / Fundo Escuro** | `#9A978F` sobre `#0F0F0E` | **6.6 : 1** | **AA** (Confortável) |
| **Botão Bronze / Fundo Escuro** | `#B08D57` sobre `#0F0F0E` | **6.2 : 1** | **AA** (Aprovado) |
| **Texto do Botão / Superfície Bronze** | `#0F0F0E` sobre `#B08D57` | **6.2 : 1** | **AA** (Aprovado) |
| **Texto Monumental / Salão Claro** | `#0F0F0E` sobre `#F1ECE3` | **16.3 : 1** | **AAA** (Excepcional) |
| **Texto Secundário / Salão Claro** | `#5F5B53` sobre `#F1ECE3` | **5.7 : 1** | **AA** (Aprovado) |
| **Acento Bronze no Salão Claro** | `#7A5C2E` sobre `#F1ECE3` | **5.3 : 1** | **AA** (Aprovado) |
| **Bordas de Campos de Entrada** | `#6B6862` sobre `#0F0F0E` | **3.5 : 1** | **AA** para UI Components (3:1) |
| **Mensagem de Erro (Argila)** | `#C4725A` sobre `#0F0F0E` | **5.4 : 1** | **AA** (Aprovado) |

> [!WARNING]
> O token `#B08D57` (bronze-500) atinge apenas ~2.6:1 sobre o mármore claro `#F1ECE3` (reprovado). Portanto, o componente chaveia obrigatoriamente para o `#7A5C2E` (bronze-700) em áreas claras.

---

## 3. Gestão de Movimento Reduzido (`prefers-reduced-motion`)

Para usuários com transtornos vestibulares, enxaqueca crônica ou cinetose, o movimento em tela pode provocar náusea. O projeto implementa tratamento via CSS e JavaScript:

### 3.1. Tratamento Global em CSS
```css
@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}
```

### 3.2. Desativação Graciosa de Timelines GSAP
```ts
// src/lib/gsap.ts
import gsap from 'gsap';

export function configureMuseumMotion() {
  if (typeof window !== 'undefined') {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      gsap.globalTimeline.timeScale(1000); // Executa instantaneamente
      // Desativa animações contínuas de 3D/Canvas
    }
  }
}
```
Nas obras 3D, quando a redução de movimento é solicitada, o canvas dinâmico é substituído por um **still render de alta fidelidade** estático.

---

## 4. Navegação por Teclado e Indicadores de Foco

1. **Skip to Exhibition Link:**  
   O primeiro elemento focável do DOM é um atalho invisível que se torna visível ao pressionar `Tab`:
   ```html
   <a href="#galeria" class="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:px-6 focus:py-3 focus:bg-bronze-500 focus:text-carvao-900 focus:font-mono">
     Saltar para as obras em exposição
   </a>
   ```
2. **Anel de Foco de Alto Contraste:**  
   O estilo padrão do navegador nunca é ocultado sem substituto. O foco do museu utiliza:
   `focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-bronze-500`.
3. **Teclas de Atalho de Galeria:**
   - `ArrowLeft` / `ArrowRight`: Navega entre obras no carrossel.
   - `Escape`: Fecha modais de detalhes ou ampliações de peças.

---

## 5. Semântica Estrutural HTML5 & Árvore de Acessibilidade

O documento obedece a uma hierarquia rigorosa sem saltos de níveis de heading:

```text
<header role="banner">            -> Topo e Navegação da Ágora
<main id="conteudo-principal">    -> Salão de Entrada
  <h1>                            -> "Pedro Santos — Museu da Ágora"
  <section aria-labelledby="h-obras">
    <h2 id="h-obras">             -> "Obras em Exposição"
    <article aria-labelledby="p-1">
      <h3 id="p-1">               -> "01 — CronoStudy"
      <figure>                    -> Imagem da Obra
        <img alt="...">           -> Descrição contextual profunda
        <figcaption>              -> Ficha técnica da obra
      </figure>
    </article>
  </section>
  <section aria-labelledby="h-contato">
    <h2 id="h-contato">           -> "Ateliê & Contato"
  </section>
</main>
<footer role="contentinfo">       -> Metadados e créditos da curadoria
```

---

## 6. Equivalentes Alternativos para Peças e Gráficos

- **Nenhum `alt` vazio em obras:** Imagens decorativas utilizam `alt=""` e `aria-hidden="true"`. Imagens de projetos contêm descrição funcional (ex: *"Interface do painel de métricas do CronoStudy com gráficos de produtividade em tons de carvão e dados tabulados"*).
- **Textos em Grego Antigo:** Inscrições clássicas decorativas recebem `lang="el"` e `aria-label` com a transliteração ou tradução quando relevante, ou são marcadas como puramente ornamentais.

---

## 7. Checklist de Homologação de Acessibilidade

- [ ] Testar navegação completa via leitor de tela **NVDA** (Windows) e **VoiceOver** (macOS/iOS).
- [ ] Rodar auditoria com ferramenta automatizada **axe DevTools** (zero violações críticas/sérias).
- [ ] Validar zoom de tela em **200%** e **400%** sem perda de conteúdo ou sobreposição de texto horizontal.
- [ ] Testar com folha de estilo de alto contraste forçado (*Windows High Contrast Mode*).
