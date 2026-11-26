# 🛠️ Museu da Ágora — Padrões de Engenharia & Qualidade

> **Objetivo:** Estabelecer o padrão de excelência de código, segurança, tipagem e esteira de CI/CD para o desenvolvimento do portfólio.

---

## 1. Diretrizes de TypeScript Estrito (*Zero `any` Policy*)

O projeto utiliza TypeScript em modo ultra-estrito. Todas as interfaces e tipos devem modelar a realidade sem concessões:

1. **Tipagem de Conteúdo das Obras:**
   ```typescript
   export type ProjectCategory = 'saas' | 'devops' | 'institutional' | 'mobile';

   export interface ProjectExhibition {
     readonly id: string;
     readonly slug: string;
     readonly title: string;
     readonly pedestalIndex: string; // Ex: "01 / 04"
     readonly category: ProjectCategory;
     readonly synopsis: {
       pt: string;
       en: string;
     };
     readonly technicalStack: readonly string[];
     readonly metrics?: {
       label: string;
       value: string;
     };
     readonly repositoryUrl?: string;
     readonly liveDeploymentUrl?: string;
     readonly coverImage: {
       src: string;
       alt: string;
       blurDataUrl: string;
     };
     readonly featured: boolean;
   }
   ```
2. **Sem Tipagens Implícitas:** Proibido o uso de `any`. Sempre preferir `unknown` em camadas de parse ou validação, resolvendo com schemas Zod ou type guards seguros.

---

## 2. Padrões de Componentização & React 19

1. **Componentes Puros e Funções Pequenas:**
   - Cada componente deve cumprir uma única responsabilidade.
   - Componentes visuais não realizam chamadas de rede diretas; dados descem via props ou Server Components de ordem superior.
2. **Uso Correto de Hooks de Animação:**
   - Ao utilizar GSAP com React, utilizar sempre `@gsap/react` com o hook `useGSAP()` com escopo demarcado para garantir limpeza automática (*garbage collection*) no unmount:
     ```tsx
     'use client';
     import { useRef } from 'react';
     import { useGSAP } from '@gsap/react';
     import gsap from 'gsap';

     export function PedestalPlate() {
       const containerRef = useRef<HTMLDivElement>(null);

       useGSAP(() => {
         gsap.from('.pedestal-inscription', {
           opacity: 0,
           y: 20,
           duration: 1.2,
           ease: 'power3.out',
         });
       }, { scope: containerRef });

       return <div ref={containerRef}>...</div>;
     }
     ```

---

## 3. Estratégia de Testes e Garantia de Qualidade

A pirâmide de testes do projeto foca em valor real e estabilidade:

```mermaid
flowchart TD
    E2E["E2E Tests (Playwright)<br/>Jornada do Visitante & Formulário"]
    Visual["Testes de Regressão Visual<br/>Capturas do Museu em Desktop & Mobile"]
    Unit["Testes Unitários & Integração (Vitest / RTL)<br/>Funções de utilidade, i18n, cálculos de grid"]

    Visual --> E2E
    Unit --> Visual
```

1. **Testes Unitários:** Otimizados para funções de formatação, seletores de projetos e geração de metadados.
2. **Testes E2E (Playwright):**
   - Validação da submissão do formulário de contato.
   - Navegação por teclado de ponta a ponta.
   - Auditoria de acessibilidade automatizada com `@axe-core/playwright`.

---

## 4. Convenções Git & Conventional Commits

Todas as mensagens de commit devem seguir a convenção clássica:

- `feat(exhibition): implementa carrossel com efeito de gravidade nos pedestais`
- `fix(a11y): corrige contraste do botão de contato em seções claras`
- `perf(fonts): ativa size-adjust para eliminar CLS no carregamento da Cormorant`
- `docs(design): adiciona matriz de proporção áurea de cores`
- `style(pedestal): refatora bordas hairline com CSS variables`

---

## 5. Práticas de Segurança e Higiene Web

1. **Content Security Policy (CSP) Estrito:** Configurado nos headers do `next.config.ts`, restringindo execução de scripts desconhecidos.
2. **Sanitização de Formulários:** Validação robusta contra injeção de HTML e honeypots para mitigação de spambots no formulário de contato.
3. **Dependency Auditing:** Auditoria regular via `npm audit` e renovação assistida de pacotes.
