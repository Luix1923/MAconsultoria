# EP-001: Design System & Identidade Visual — Brownfield Enhancement

> **Status:** Ready | **Criado por:** @pm (Morgan) | **Data:** 2026-05-17
> **Executor principal:** @ux-design-expert + @dev | **Quality Gate:** @qa

---

## Epic Goal

Implementar a identidade visual real da MA Assessoria e Consultoria LTDA na landing page existente, criando um design system coeso e fiel à logo (paleta navy, tipografia, espaçamento, componentes), garantindo que cada pixel reflita a marca com profissionalismo.

---

## Existing System Context

- **Tecnologia:** Next.js 16, React 19, TypeScript, Tailwind CSS v4, Framer Motion
- **Componentes existentes:** Header, Hero, Services, WhyUs, Testimonials, Contact, Footer
- **Design atual:** Paleta navy básica implementada (`navy-800: #0D2B6E`), sem logo real, placeholder de contato
- **Integração:** Todos os componentes se conectam via `app/page.tsx`
- **Paleta extraída da logo:** Azul marinho escuro (#0D2B6E), Azul médio (#1E5FA8), Azul claro (#5BA3D9), Background (#EBF5FB)

---

## Enhancement Details

**O que será adicionado/alterado:**
1. Logo real da empresa inserida no Header e Footer
2. Design System completo: tokens de cor, tipografia Inter com hierarquia clara, espaçamento padronizado
3. Refinamento visual de todas as seções para fidelidade máxima com a logo
4. Número real de WhatsApp e dados de contato reais
5. Otimizações de responsividade e microinterações

**Como integra com o sistema existente:**
- Substituição cirúrgica de valores e componentes existentes
- Sem mudança de arquitetura ou roteamento
- Tailwind CSS v4 @theme atualizado com tokens finais

**Success Criteria:**
- [ ] Logo real aparece no header e footer
- [ ] Design system documentado com todos os tokens
- [ ] Todas as seções usam exclusivamente os tokens do design system
- [ ] WhatsApp e contatos com dados reais
- [ ] Build sem erros, Lighthouse score ≥ 90

---

## Stories

### Story 1.1 — Logo Real + Header/Footer Refinado
- **Descrição:** Inserir a logo real da MA Assessoria no Header e Footer. Refinar layout do header com logo, ajustar proporções e comportamento scroll.
- **Executor:** `@ux-design-expert` → `@dev`
- **Quality Gate:** `@qa` (visual review)
- **Quality Gate Tools:** `[visual_review, responsive_check, accessibility_check]`
- **Risk:** LOW — substituição visual sem impacto funcional
- **Quality Gates:** Pre-Commit (acessibilidade alt text), Pre-PR (responsividade mobile)

### Story 1.2 — Design System Completo (Tokens + Tipografia)
- **Descrição:** Criar e documentar o design system completo: tokens de cor finais no `globals.css`, escala tipográfica com Inter, espaçamento sistemático, sombras e bordas. Aplicar em todos os componentes.
- **Executor:** `@ux-design-expert` → `@dev`
- **Quality Gate:** `@architect`
- **Quality Gate Tools:** `[token_consistency, pattern_validation, css_review]`
- **Risk:** MEDIUM — mudanças em todos os componentes
- **Quality Gates:** Pre-Commit (token usage), Pre-PR (visual regression check)

### Story 1.3 — Refinamento Visual de Todas as Seções
- **Descrição:** Refinar Hero (glassmorphism, gráfico animado), Services (cards com hover states), WhyUs (stats animados), Testimonials (carrossel ou grid refinado), Contact (form polido com validação visual), Footer (links ativos, cores corretas). Inserir dados reais de contato.
- **Executor:** `@dev`
- **Quality Gate:** `@qa`
- **Quality Gate Tools:** `[ui_review, animation_check, form_validation, mobile_review]`
- **Risk:** LOW-MEDIUM — melhorias visuais incrementais
- **Quality Gates:** Pre-Commit (lint + typecheck), Pre-PR (mobile + desktop review)

---

## Compatibility Requirements

- [x] Roteamento Next.js App Router — sem alterações
- [x] Tailwind v4 CSS-first — sem tailwind.config.ts
- [x] `"use client"` apenas onde necessário
- [x] Framer Motion mantido para animações
- [x] Build sem erros TypeScript

---

## Risk Mitigation

- **Risco principal:** Introduzir regressões visuais ao alterar componentes compartilhados
- **Mitigação:** Alterar um componente por vez, testar visualmente em cada story
- **Rollback:** Git revert por story individual (commits atômicos por story)

---

## Definition of Done

- [ ] Logo real inserida e visível em mobile + desktop
- [ ] Design system documentado em `docs/design-system.md`
- [ ] Todos os dados de contato (WhatsApp, email) são reais
- [ ] Build `npm run build` sem erros
- [ ] Responsive em mobile (375px), tablet (768px), desktop (1280px)
- [ ] Lighthouse Performance ≥ 90

---

## Handoff para @sm

> "Por favor, crie stories detalhadas para este epic brownfield. Considerações:
> - Sistema existente em Next.js 16 + Tailwind v4 + Framer Motion
> - Pontos de integração: `globals.css` (tokens), `components/*.tsx` (todos os 7 componentes), `public/` (logo)
> - Padrões a seguir: Tailwind v4 CSS-first, Framer Motion para animações, `"use client"` seletivo
> - Compatibilidade crítica: manter build funcional após cada story
> - Cada story deve verificar que o build não quebra
> O epic deve entregar identidade visual fiel à logo MA Assessoria."
