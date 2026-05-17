# Coding Standards — MA Assessoria e Consultoria LTDA

## TypeScript
- Strict mode ativado
- Sem `any` explícito
- Tipos definidos inline quando simples, interface/type quando reutilizado

## React / Next.js
- App Router (não Pages Router)
- `"use client"` somente quando necessário (hooks, eventos, estado)
- Server Components por padrão
- Imagens via `next/image` quando externas

## Tailwind CSS v4
- Cores via variáveis `navy-*` definidas em `globals.css` com `@theme`
- **Sem** `tailwind.config.ts` — configuração é CSS-first
- Classes utilitárias inline no JSX

## Componentes
- Um componente por arquivo
- PascalCase para nome do arquivo e componente
- Props tipadas com interface TypeScript
- Animações via Framer Motion (`motion.div` com `whileInView`)

## Estrutura de Componente
```tsx
"use client"; // apenas se necessário

import { ... } from "...";

interface Props { ... } // apenas se tiver props

export default function NomeComponente({ prop }: Props) {
  return ( ... );
}
```

## Commits
- Conventional Commits: `feat:`, `fix:`, `refactor:`, `docs:`, `style:`
- Mensagens em português ou inglês (consistência dentro do PR)
