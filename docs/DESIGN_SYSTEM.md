# 🏛️ Museu da Ágora — Direção de Arte & Design System

> **Conceito Estético:** Arquitetura clássica grega reinterpretada em uma linguagem contemporânea, brutalista-sóbria, minimalista e imersiva.  
> **Fonte da Verdade:** [PDF Preview do Design](./Museu%20da%20Ágora%20—%20preview%20do%20site.pdf) e [Direcionamento de Design do Portfólio](../O%20Museu%20da%20Ágora%20direção%20de%20design%20do%20portfólio.md).

---

## 1. Filosofia Visual: O Museu vs. O Portfólio Tradicional

A maior parte dos portfólios contemporâneos sofre de saturação: gradientes chamativos, bordas neon, templates repetitivos e cards genéricos. 

O projeto **"O Museu da Ágora"** segue uma direção diametralmente oposta:
- **Espaço Negativo e Silêncio:** Respiro intencional generoso entre as obras. O visitante caminha pelos salões como se visitasse a Acrópole ou uma galeria de arte moderna de Berlim ou Atenas.
- **Hierarquia Escultórica:** Títulos monumentais talhados em serifa de alto contraste, contrastados com micro-anotações técnicas em monospace.
- **Rigidez Material e Raio Zero:** Raio de borda **zero** em tudo (`rounded-none`). Sem sombras flutuantes genéricas; apenas hairlines de 1px e degraus tonais entre carvão, pedra e mármore.
- **Friso Arquitetural:** Divisores feitos de duas linhas de 1px com 4px entre elas, evocando o entablamento clássico.
- **Capas das Obras:** Proporção 16:10 em desktop (~proporção áurea) e 4:5 no mobile. Em repouso, visual dessaturado em tons de pedra; no hover, a cor viva é revelada por máscara retangular.

---

## 2. Paleta de Cores e Sistema de Tokens

O design adota uma regra tonal de estrita proporção:
**60% Carvão (Base) | 30% Mármore (Contraste/Texto/Inversões) | 8% Pedra (Neutros) | 2% Bronze (Acento Singular)**.

### 2.1. Tokens de Superfície e Fundo

| Token | HEX | Função Arquitetural |
|---|---|---|
| `--color-carvao-900` | `#0F0F0E` | O piso e a penumbra da galeria (fundo principal absoluto). |
| `--color-carvao-800` | `#171716` | Pedestais, blocos suspensos e superfícies elevadas (ex: header). |
| `--color-carvao-700` | `#222220` | Estados de hover em superfícies e cartões de exposição. |
| `--color-hairline-dark` | `#2E2D2A` | Linhas milimétricas (1px) de demarcação e eixos clássicos. |

### 2.2. Tokens Neutros de Pedra e Mármore

| Token | HEX | Função Arquitetural |
|---|---|---|
| `--color-marmore-50` | `#F1ECE3` | Texto monumental e títulos no escuro; fundo do salão "Quem Constrói" (Sobre). |
| `--color-marmore-100` | `#E6E0D4` | Superfícies secundárias de apoio nas seções claras. |
| `--color-marmore-300` | `#CFC8BA` | Divisórias e bordas nos salões claros. |
| `--color-pedra-400` | `#9A978F` | Texto secundário, descrições da curadoria e legendas no escuro. |
| `--color-pedra-500` | `#6B6862` | Molduras de inputs, bordas inativas e metadados. |
| `--color-pedra-600` | `#5F5B53` | Texto secundário sobre fundo mármore claro. |

### 2.3. O Acento Singular: Bronze Clássico

O bronze representa a única cor cromática ativa no museu, funcionando como ponto focal (*focal point*).

| Token | HEX | Aplicação Permitida |
|---|---|---|
| `--color-bronze-500` | `#B08D57` | Botão primário de ação, numerais das obras (`01 / 06`), anel do cursor e foco. |
| `--color-bronze-400` | `#C9A56B` | Estado de hover ativo do acento no ambiente escuro. |
| `--color-bronze-700` | `#7A5C2E` | Acento adaptado para salões de fundo claro (garante contraste WCAG AA ≥ 4.5:1). |

> [!CAUTION]
> **Regra de Ouro do Bronze:** O bronze nunca pode ser utilizado em títulos completos, fundos inteiros de seções ou bordas de cards. Limite-se a **no máximo 2 instâncias de bronze por tela**.

### 2.4. Sinalização de Erro Funcional

| Token | HEX | Descrição |
|---|---|---|
| `--color-argila-400` | `#C4725A` | Alertas e erros no tema escuro (remete a terracota grega). |
| `--color-argila-700` | `#9B3F28` | Alertas e erros no tema claro. |

---

## 3. Tipografia Monumental

O sistema tipográfico apoia-se em três vozes complementares:

```mermaid
graph LR
    Cormorant["Cormorant Garamond (Display)"] -->|Voz Escultural| Titulos["Títulos Monumentais, Nomes & Obras"]
    Hanken["Hanken Grotesk (Sans)"] -->|Voz Moderna| Corpo["Narrativa da Curadoria, Sinopses & Textos"]
    JetBrains["JetBrains Mono (Monospace)"] -->|Voz Arqueológica| Metadados["Rótulos, Numerais 01/06, Tags & Nav"]
```

### 3.1. Escala Fluida Exata do Museu (Fibonacci & Proporção Áurea)

| Token | Uso no PDF de Design | Mobile 375 | Desktop 1440 | Entrelinha | Tracking |
|---|---|---|---|---|---|
| **`display-xl`** | Nome no hero ("Pedro Santos / Gabriel") | ~100px | ~197px | 0.86 | -0.035em |
| **`display-lg`** | Títulos de seção ("Quem Constrói", "A Galeria") | ~64px | ~134px | 0.92 | -0.03em |
| **`display-md`** | Títulos de projeto em detalhe / Cargo | ~42px | ~80px | 1.02 | -0.02em |
| **`heading`** | Título de card de projeto, h3 | ~28px | ~41px | 1.10 | -0.01em |
| **`lead`** | Frase de posicionamento | ~19px | ~28px | 1.40 | -0.005em |
| **`body`** | Texto corrido (máx. 62ch) | 16px | 18px | 1.65 | 0 |
| **`label (mono)`**| Nav, botões, placas, tags | 12px | 13px | 1.40 | +0.14em |
| **`micro (mono)`**| Contadores e índices arqueológicos | 11px | 11px | 1.40 | +0.18em |

### 3.2. Regras Estritas de Composição
1. **Fontes Proibidas:** É expressamente vetado o uso de fontes utilitárias genéricas como *Inter*, *Roboto*, *Poppins* e *Montserrat*.
2. **Uso de Itálico:** No máximo um itálico por título, reservado para a palavra emocional (ex: *"Quem Constrói"*, *"A Galeria"*, *"Santos."*).
3. **Quebra e Equilíbrio:** `text-wrap: balance` nos títulos e `text-wrap: pretty` nos parágrafos.
4. **Sem Caixa Alta em Cormorant:** A Cormorant Garamond nunca deve ser colocada em `uppercase` forçado. A caixa alta é exclusiva da `JetBrains Mono`.

---

## 4. Estrutura de Telas Conforme o Preview Oficial (PDF)

Conforme documentado no [PDF Preview do Design](./Museu%20da%20Ágora%20—%20preview%20do%20site.pdf):

1. **Página 1 — Entrada / Preloader (Museu da Ágora):**
   - Microtexto: `ENTRADA — MUSEU DA ÁGORA`.
   - Botão de escape: `PULAR INTRO →` no canto superior direito.
   - Centro: `Pedro Gabriel — DESENVOLVEDOR FRONT-END & FULL-STACK`.
   - Fase do preloader: `II / III — ERGUENDO A COLUNA`.
2. **Página 2 — O Salão Hero (Desktop):**
   - Header com logo coluna clássica, `Pedro Santos`, navegação `01 Sobre`, `02 Projetos`, `03 Contato`, seletor `PT / EN` e atalho `Currículo ↓`.
   - Lado esquerdo: Nome monumental em display com itálico emocional, mini bio, botão primário (`VER PROJETOS →`), secundário (`CONTATO`) e `CURRÍCULO ↓`.
   - Centro/Direita: Escultura da Coluna Dórica em 3D sobre pedestal com placa arqueológica (`PEÇA 00 · COLUNA DÓRICA / MÁRMORE · 3D COM GSAP`).
   - Rodapé da dobra: Redes sociais (GitHub ↗, LinkedIn ↗) e indicador de scroll `↓ ROLE PARA EXPLORAR`.
3. **Página 3 — O Salão Hero (Mobile 375px):**
   - Menu hambúrguer minimalista, tipografia fluida recalculada sem overflow horizontal, CTA de toque com altura mínima de 48px.
4. **Página 4 — Seção I: Quem Constrói (Salão Invertido Mármore-50):**
   - Fundo claro em mármore `#F1ECE3` com texto em carvão `#0F0F0E`.
   - Lado esquerdo: `I — SOBRE`, título `Quem Constrói`, localização `OLINDA — PERNAMBUCO / UNINASSAU · 6º PERÍODO`.
   - Lado direito: 3 artigos com numerais romanos em bronze (`I Quem sou`, `II O que faço`, `III O que busco`) e blocos de competências (`INTERFACE`, `SERVIDOR`, `EM ESTUDO`).
5. **Página 5 — Seção II: A Galeria de Projetos:**
   - Fundo escuro em carvão `#0F0F0E`.
   - Título monumental `A Galeria`.
   - Filtros de categoria: `TODOS (06)`, `WEB APPS`, `SITES`, `APIS/BACK-END`, `ACADÊMICOS`.
   - Carrossel horizontal com numerais estilizados (`01 / 06`), ordem arquitetural (ex: `ORDEM CORÍNTIA`, `ORDEM JÔNICA`), botão `VER PEÇA →`.
6. **Página 6 — Detalhes da Obra (Visão Expandida da Peça):**
   - Botão de retorno: `← VOLTAR À GALERIA`.
   - Divisão analítica: `PROBLEMA`, `O QUE FIZ`, `STACK`, `DESTAQUES` e links `VER DEMO ↗`, `GITHUB ↗`.
7. **Página 7 — Seção III: O Ateliê / Contato & Encerramento:**
   - Título `Vamos conversar`.
   - Formulário minimalista sublinhado (sem caixas): `NOME`, `E-MAIL`, `MENSAGEM`, com tratamento de erro em terracota argila.
   - Botão `ENVIAR MENSAGEM →` e download de currículo.
   - Rodapé com copyright, atalho `VOLTAR AO TOPO ↑` e seletor `PT / EN`.

---

## 5. Botões, Links e Formulários

| Elemento | Estado Normal | Hover | Foco (Acessibilidade) |
|---|---|---|---|
| **Botão Primário** | Fundo bronze-500, texto carvão-900, mono uppercase, altura 56px, `rounded-none`. | Wipe de mármore-50 de baixo para cima, texto continua carvão. | Anel 2px mármore, offset 3px. |
| **Botão Secundário** | Borda 1px pedra-400, fundo transparente, texto mármore-50, `rounded-none`. | Borda e texto tornam-se bronze-400. | Anel 2px mármore, offset 3px. |
| **Campos de Formulário** | Linha inferior 1px (pedra-500 no escuro, pedra-600 no claro). Sem caixas ou cantos arredondados. | - | Borda 2px bronze (bronze-700 no claro) e label em bronze. |
| **Erro de Formulário** | Borda 1px argila-400 / argila-700, texto em mono com prefixo `"ERRO —"`. | - | Anel argila. |
