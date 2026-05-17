# Source Tree — MA Assessoria e Consultoria LTDA

```
Michelconsultoria/
├── .aiox-core/           # Framework AIOX (não editar manualmente)
├── .claude/              # Configurações Claude Code + agentes AIOX
│   ├── agents/           # Definições dos agentes (@pm, @dev, @qa, etc.)
│   ├── commands/AIOX/    # Slash commands dos agentes
│   ├── rules/            # Regras automáticas carregadas pelo Claude Code
│   ├── skills/           # Skills disponíveis
│   └── CLAUDE.md         # Instruções globais do projeto
├── app/
│   ├── globals.css       # Tema de cores (Tailwind v4 @theme)
│   ├── layout.tsx        # Layout raiz (metadata SEO, fonte Inter)
│   └── page.tsx          # Página principal (composição de seções)
├── components/
│   ├── Header.tsx        # Navegação sticky com menu mobile
│   ├── Hero.tsx          # Seção principal com gráfico animado
│   ├── Services.tsx      # Cards dos 4 serviços
│   ├── WhyUs.tsx         # Diferenciais + stats + CTA banner
│   ├── Testimonials.tsx  # Depoimentos de clientes
│   ├── Contact.tsx       # Formulário de contato → WhatsApp
│   └── Footer.tsx        # Rodapé com links e contato
├── docs/
│   ├── prd.md            # Product Requirements Document
│   ├── framework/        # Documentação técnica
│   │   ├── tech-stack.md
│   │   ├── source-tree.md
│   │   └── coding-standards.md
│   ├── architecture/     # Decisões arquiteturais
│   └── stories/          # User stories (@sm/@po/@dev)
├── public/               # Assets estáticos (logo, imagens)
├── package.json
├── next.config.ts
├── tsconfig.json
└── postcss.config.mjs
```
