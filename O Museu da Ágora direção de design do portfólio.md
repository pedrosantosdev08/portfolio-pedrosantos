## Style guide

### Cores

| Token | HEX | Uso |
| --- | --- | --- |
| carvão-900 | `#0F0F0E` | Fundo principal |
| carvão-800 | `#171716` | Superfícies elevadas, pedestal |
| carvão-700 | `#222220` | Hover de superfície |
| hairline-dark | `#2E2D2A` | Linhas decorativas no escuro |
| pedra-400 | `#9A978F` | Texto secundário no escuro |
| pedra-500 | `#6B6862` | Borda de campos no escuro |
| pedra-600 | `#5F5B53` | Texto secundário e borda de campos no claro |
| mármore-50 | `#F1ECE3` | Texto principal no escuro, fundo das seções invertidas |
| mármore-100 | `#E6E0D4` | Superfície secundária no claro |
| mármore-300 | `#CFC8BA` | Hairline no claro |
| **bronze-500** | `#B08D57` | Acento: botão, números, cursor (no escuro) |
| bronze-400 | `#C9A56B` | Hover do acento no escuro |
| bronze-700 | `#7A5C2E` | Acento nas seções claras |
| argila-400 / 700 | `#C4725A` / `#9B3F28` | **Só estado de erro** (escuro / claro) |

**Proporção:** 60% carvão, 30% mármore (texto e seções invertidas), 8% pedra, 2% bronze. O erro é a única exceção funcional ao "um único acento", e nunca é decorativo.

**Bronze só pode aparecer em:** botão primário, numerais (`01 / 06`), cursor, hover de links, indicador ativo da nav, foco de campo e um detalhe da peça 3D. **Nunca** em títulos, fundos de seção, bordas de cards ou ícones. Regra prática: no máximo 2 elementos bronze por tela.

**Contraste** (calculado à mão; confirme no WebAIM antes de travar os valores)

| Par | Razão aprox. | Resultado |
| --- | --- | --- |
| mármore-50 sobre carvão-900 | 16,3:1 | AAA |
| pedra-400 sobre carvão-900 | 6,6:1 | AA |
| bronze-500 sobre carvão-900 | 6,2:1 | AA |
| carvão-900 sobre bronze-500 (botão) | 6,2:1 | AA |
| carvão-900 sobre mármore-50 | 16,3:1 | AAA |
| pedra-600 sobre mármore-50 | 5,7:1 | AA |
| bronze-700 sobre mármore-50 | 5,3:1 | AA |
| argila-400 sobre carvão / argila-700 sobre mármore | 5,4:1 / 5,7:1 | AA |
| pedra-500 sobre carvão (borda de campo) | 3,5:1 | AA para componentes (3:1) |

Atenção: o bronze-500 **falha** sobre mármore (cerca de 2,6:1). Por isso existe o bronze-700 para as seções claras: é o mesmo acento em tom mais profundo.

### Tipografia

**Display, duas opções**

- **Cormorant Garamond:** proporções clássicas e itálico gravado e elegante.
- **Bodoni Moda:** contraste extremo, mais cara de revista de moda que de pedra. Os fios finos tendem a quebrar em telas pequenas.

**Escolha: Cormorant Garamond**, pesos 500 romano e 500 itálico. Evite o 300, porque o fio some sobre fundo escuro. Tamanho mínimo de display: 28px.

**Corpo:** Hanken Grotesk 400/500. **Rótulos:** JetBrains Mono 400/500, caixa alta. O subset grego do JetBrains Mono existe no Google Fonts (confirme ao importar), e é ele que cobre o microtexto grego, já que Cormorant e Bodoni não têm grego.

**Carregamento:** `next/font`, subset latin, `display: swap`, 3 arquivos de display no máximo.

**Escala** (os valores fluidos usam `clamp()` no Tailwind)

| Token | Uso | Mobile 375 | Desktop 1440 | Entrelinha | Tracking |
| --- | --- | --- | --- | --- | --- |
| display-xl | Nome no hero | \~100px | \~197px | 0,86 | −0,035em |
| display-lg | Títulos de seção | \~64px | \~134px | 0,92 | −0,03em |
| display-md | Cargo, título de projeto | \~42px | \~80px | 1,02 | −0,02em |
| heading | Item de lista, h3 | \~28px | \~41px | 1,1 | −0,01em |
| lead | Frase de posicionamento | \~19px | \~28px | 1,4 | −0,005em |
| body | Texto corrido (máx. 62ch) | 16px | 18px | 1,65 | 0 |
| small | Notas, legendas | 14px | 14px | 1,5 | 0 |
| label (mono) | Nav, botões, placas | 12px | 13px | 1,4 | +0,14em |
| micro (mono) | Contadores decorativos | 11px | 11px | 1,4 | +0,18em |

Fórmulas: xl = `clamp(88px, 67px + 9vw, 248px)`, lg = `clamp(56px, 40px + 6.5vw, 168px)`, md = `clamp(40px, 28px + 3.6vw, 88px)`.

**Regras**

- **Itálico:** um por título, no máximo, na palavra emocional. Exemplos: "Pedro *Gabriel*", "Peças em *exposição*" / "Works on *display*".
- **Quebra:** `text-wrap: balance` nos títulos e `pretty` no corpo. Sem hifenização nos displays.
- **PT vs EN:** o português tende a ser 15–25% mais longo. Títulos precisam aguentar 2 linhas, sem altura fixa em nenhum container de texto.

### Espaçamento

Escala de Fibonacci, que é a proporção que o conceito pede: `4 · 8 · 13 · 21 · 34 · 55 · 89 · 144 · 233`.

- **Padding vertical de seção:** `clamp(89px, 12vw, 233px)`.
- **Espaço entre bloco e bloco:** 55–89. **Entre título e corpo:** 34. **Entre rótulo e título:** 13.

### Grid

| Breakpoint | Colunas | Margem | Gutter |
| --- | --- | --- | --- |
| 375 (base) | 4 | 21 | 13 |
| 768 | 8 | 34 | 21 |
| 1280 | 12 | 55 | 21 |
| 1680+ | 12, contêiner máx. 1560 | auto | 34 |

- **Assimetria obrigatória:** divisões 4/8 e 5/7. Nada centralizado, exceto o preloader e o fechamento do Contato. O hero é alinhado à esquerda.
- **Capas de projeto:** 16:10 no desktop (aproximadamente a proporção áurea) e 4:5 no mobile.
- **Superfície:** raio de borda **zero** em tudo. Sem sombras, só hairlines e degraus de tom. A única exceção é uma sombra de contato localizada sob a peça 3D.
- **Friso:** divisor feito de duas linhas de 1px com 4px entre elas, evocando o entablamento.
- **Textura:** grão estático de 3–4% de opacidade (PNG de 256px em tile), nunca sobre texto.
- **Imagens de projeto:** em repouso, em escala de cinza e contraste leve, como pedra. No hover, a cor é revelada por máscara retangular.

### Botões e links

|  | Primário | Secundário | Link de texto |
| --- | --- | --- | --- |
| **Repouso** | Fundo bronze-500, texto carvão, mono caixa alta, altura 56px, padding 0 34, seta fina | Borda 1px pedra-400, texto mármore | Mono, sublinhado 1px, offset 6px |
| **Hover** | Bloco de mármore sobe de baixo (wipe 0,5s), texto continua carvão | Borda e texto viram bronze-400 | Sublinhado se redesenha da esquerda e vira bronze |
| **Foco (teclado)** | Anel 2px mármore, offset 3px | Idem | Idem |
| **Ativo** | Desce 1px | Idem | Idem |
| **Carregando** | Rótulo vira "ENVIANDO" e uma linha de 1px percorre a base | n/a | n/a |
| **Desativado** | 40% de opacidade, sem hover | Idem | n/a |

- **Seção clara:** anel de foco em carvão, botão primário em bronze-700 com texto mármore-50 (cerca de 5,3:1), links em bronze-700.
- **Alvo de toque:** mínimo de 44px.
- **`::selection`:** fundo bronze, texto carvão.

### Campos de formulário

Estilo sublinhado, sem caixa. Rótulo mono acima, borda inferior 1px (pedra-500 no escuro, pedra-600 no claro).

- **Foco:** borda 2px bronze (bronze-700 no claro) e rótulo bronze.
- **Erro:** borda argila, mensagem em mono abaixo com prefixo "ERRO —".
- **Sucesso:** a linha se completa em bronze e aparece "MENSAGEM ENVIADA".
- **Acessibilidade:** estado nunca só por cor (sempre texto junto), `aria-live="polite"` nas mensagens.

### Cursor customizado

Ponto de 6px bronze que segue sem atraso, mais um anel de 36px com 1px em bronze a 60%, que segue com atraso suave.

| Estado | Comportamento |
| --- | --- |
| Padrão | Ponto + anel |
| Link / botão | Anel cresce para 56px |
| Capa de projeto | Anel de 96px preenchido bronze, com "VER PEÇA" em mono carvão |
| Carrossel (arrastar) | Anel de 80px com "ARRASTE" e setas |
| Seção clara | Cor muda para bronze-700 |
| Campos de texto | Cursor nativo, sempre |
| Touch (`pointer: coarse`) | Desligado |
| `prefers-reduced-motion` | Sem atraso nem escala, ou cursor nativo |

### Tokens de movimento

- **Durações:** micro 0,3s · base 0,6s · cena 1,0–1,4s · preloader até 2,4s.
- **Easings:** entradas `power3.out`, transições `expo.inOut`, hover `power2.inOut`.
- **Princípio:** peso de mármore, começa lento e termina preciso. Sem bounce, elastic ou back.
- **`prefers-reduced-motion`:** sem parallax, sem scrub, sem rotação 3D. Só fades curtos e troca de cor.

## Próximo passo

Após a aprovação, o item 3 começa pelo wireframe do **Preloader e do Hero**, e depois as demais seções, uma por vez.
