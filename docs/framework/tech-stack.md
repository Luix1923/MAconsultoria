# Tech Stack — MA Assessoria e Consultoria LTDA

## Frontend
- **Next.js 16.2.6** — App Router, SSG/SSR
- **React 19** — UI library
- **TypeScript 5** — Type safety
- **Tailwind CSS v4** — Utility-first CSS (config via @theme em globals.css, sem tailwind.config.ts)
- **Framer Motion 11** — Animações declarativas
- **Lucide React** — Ícones

## Build & Dev
- **Turbopack** — Bundler (Next.js 16 padrão)
- **ESLint** — Linting

## Deploy
- **Vercel** — Hosting recomendado (zero-config para Next.js)

## Convenções
- Componentes em `components/` com PascalCase
- "use client" obrigatório em componentes com hooks ou eventos
- Cores via variáveis CSS navy-* definidas no @theme do globals.css
- Sem tailwind.config.ts (Tailwind v4 é CSS-first)
