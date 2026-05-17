# PRD — MA Assessoria e Consultoria LTDA
## Landing Page Institucional

> **Versão:** 1.0 | **Status:** Active | **Criado em:** 2026-05-17

---

## 1. Visão Geral

**Produto:** Landing page institucional para MA Assessoria e Consultoria LTDA  
**Objetivo:** Apresentar os serviços da empresa, estabelecer credibilidade e converter visitantes em leads qualificados via WhatsApp e formulário de contato.

---

## 2. Problema

A MA Assessoria e Consultoria LTDA não possui presença digital estruturada para prospecção de clientes. Potenciais clientes não encontram informações claras sobre os serviços, diferenciais e formas de contato da empresa.

---

## 3. Objetivo de Negócio

- Aumentar a captação de leads qualificados em **30% em 3 meses**
- Estabelecer presença digital profissional alinhada com a identidade visual da marca
- Reduzir o ciclo de vendas ao qualificar leads antes do primeiro contato

---

## 4. Público-Alvo

- **Primário:** Donos e diretores de PMEs (Pequenas e Médias Empresas) buscando crescimento
- **Secundário:** Gestores comerciais interessados em estratégias de prospecção
- **Localização:** Brasil (atendimento presencial e online)

---

## 5. Requisitos Funcionais

### FR-001: Seção Hero
- Headline clara com proposta de valor
- CTA principal para agendamento de consulta
- CTA secundário para WhatsApp
- Elemento visual de credibilidade (gráfico de crescimento)

### FR-002: Seção de Serviços
- Exibir os 4 serviços principais com ícone, título e descrição
- Link para seção de contato em cada card

### FR-003: Seção de Diferenciais
- Exibir 4 métricas de credibilidade (clientes, anos, satisfação, crescimento)
- Exibir 4 diferenciais competitivos com ícone e descrição
- Banner CTA no final da seção

### FR-004: Seção de Depoimentos
- Exibir no mínimo 3 depoimentos de clientes reais
- Avaliação por estrelas e identificação do cliente

### FR-005: Seção de Contato
- Formulário com: nome, e-mail, telefone, mensagem
- Envio via WhatsApp (link direto com mensagem pré-formatada)
- Exibir telefone, e-mail e localização
- Botão de acesso direto ao WhatsApp

### FR-006: Header
- Logo e nome da empresa
- Menu de navegação com smooth scroll
- Menu hamburguer para mobile
- CTA no header

### FR-007: Footer
- Links de navegação
- Lista de serviços
- Informações de contato
- Redes sociais
- CNPJ e copyright

---

## 6. Requisitos Não-Funcionais

### NFR-001: Performance
- LCP (Largest Contentful Paint) < 2.5s
- Score do Lighthouse ≥ 90

### NFR-002: Responsividade
- Totalmente responsivo: mobile, tablet, desktop
- Menu mobile funcional

### NFR-003: SEO
- Metadados completos (title, description, OG tags)
- Semântica HTML correta
- Idioma definido como pt-BR

### NFR-004: Acessibilidade
- Contraste adequado (WCAG AA)
- Alt text em imagens
- Navegação por teclado

---

## 7. Stack Técnica

- **Framework:** Next.js 16 (App Router)
- **Linguagem:** TypeScript
- **Estilização:** Tailwind CSS v4
- **Animações:** Framer Motion
- **Ícones:** Lucide React
- **Deploy:** Vercel (recomendado)

---

## 8. Paleta de Cores (baseada na logo)

| Token | Hex | Uso |
|-------|-----|-----|
| `navy-800` | `#0D2B6E` | Cor primária, textos principais |
| `navy-500` | `#1E5FA8` | Cor secundária, botões |
| `navy-400` | `#5BA3D9` | Acento, destaques |
| `navy-50` | `#EBF5FB` | Background sections |

---

## 9. Estrutura de Componentes

```
app/
  layout.tsx      — Layout global com Inter font e metadata SEO
  page.tsx        — Página principal (composição de seções)
  globals.css     — Tema de cores Tailwind v4

components/
  Header.tsx      — FR-006
  Hero.tsx        — FR-001
  Services.tsx    — FR-002
  WhyUs.tsx       — FR-003
  Testimonials.tsx — FR-004
  Contact.tsx     — FR-005
  Footer.tsx      — FR-007
```

---

## 10. Epics

| ID | Epic | Status |
|----|------|--------|
| EP-001 | Landing Page V1 (MVP) | In Progress |
| EP-002 | Otimização de Performance e SEO | Planned |
| EP-003 | Integração com CRM / Analytics | Planned |
| EP-004 | Blog / Conteúdo Educativo | Planned |
