# Tasks: Remake da página inicial da Otto — Astro + Cloudflare, WCAG 2.1 AA

> feature: web-page

<!--
  T-xxx = tarefa. Refs: história/critério atendido. Arquivos: caminhos
  separados por vírgula. Status: pendente | em-andamento | concluida.
-->

## T-001 — Setup do Astro e pipeline de build/test [concluida]
- Refs: US-006, AC-016
- Arquivos: astro.config.mjs, package.json, wrangler.toml, tsconfig.json, test/index.spec.ts, src/index.ts, src/.prettierrc
- Esforço: médio
- Notas: `src/index.ts` e `src/.prettierrc` ficam intocados (Worker fora de escopo, AMS-006) — mapeados só para rastreio. Instalar `astro` (static output); mover o assets dir do Worker de `./public` para `./dist`; script `build: astro build`; o HTML monolítico atual fica em `public/index.html.legacy` como referência até o remake fechar; corrigir `test/index.spec.ts` (espera "Hello, World!" mas o Worker retorna 404 em /) para assercões reais do Worker (404 em /, UUID em /random).

## T-002 — Design system da marca (CSS) [concluida]
- Refs: US-005, US-006, US-008, AC-013, AC-014, AC-015, AC-018
- Arquivos: src/styles/brand.css
- Esforço: alto
- Notas: tokens `:root` (`--bg: #141E30`, `--fg` ≥4.5:1 sobre `--bg`, `--accent: #FC007A` e usos ≥3:1 para texto grande/gráficos, azuls `#003852`/`#141E30`, cinza `#BEBBBB`); fundo blueprint (`linear-gradient` grade, `background-size: 100px 100px, 20px 20px`, `background-attachment: fixed`); foco visível via `:focus-visible` com outline ≠ none; tipografia Big Shoulders Stencil Display (títulos), Mitr e Saira Semi Condensed (corpo) com preconnect; media queries com `max-width: 768px`; skip-link.

## T-003 — Hero e proposta de valor [concluida]
- Refs: US-001, AC-001, AC-002, AC-003, AC-011
- Arquivos: src/components/Hero.astro
- Esforço: alto
- Notas: h1 único — ex.: "Design fine-art crates in minutes, not days."; subcopy com a dor (listas de obras que mudam às vésperas do envio); strip de métricas "30–45 minutes" vs "2–6 hours" e "30%+ productivity"; CTA primário (mailto) acima da dobra; todas as imagens com alt real ou alt="" + role="presentation".

## T-004 — Seção ROI / business case [concluida]
- Refs: US-002, AC-004, AC-005, AC-011
- Arquivos: src/components/Roi.astro
- Esforço: médio
- Notas: cartões de métrica — "775% ROI", "6 weeks payback", "30–40% material savings"; contexto: cotação 8–10x mais rápida; 200% ROI médio dos concorrentes (comparativo).

## T-005 — Seção de dados de mercado [concluida]
- Refs: US-003, AC-006, AC-011
- Arquivos: src/components/MarketProof.astro
- Esforço: médio
- Notas: citar "95,000 galleries", "3,200 fine-art shippers", "$2.8 billion" (US$ 2,8 bi logística fine art 2024); fonte visível: Art Basel/UBS Art Market Report 2024 + relatório competitivo Otto 2024.

## T-006 — Storytelling e prova social (Grupo Alke) [concluida]
- Refs: US-003, AC-007, AC-011
- Arquivos: src/components/CaseStudy.astro
- Esforço: médio
- Notas: narrativa do fundador — 4 anos no comercial do Grupo Alke (Miami/Brasil); retrabalho em listas de obras às vésperas de feiras; "I wish I had a tool for that list." → Otto; foco em produtividade, saúde mental, lucro e tempo.

## T-007 — Oferta, trial e CTA de conversão [concluida]
- Refs: US-004, AC-008, AC-009, AC-011
- Arquivos: src/components/OfferCta.astro
- Esforço: médio
- Notas: CTA principal `mailto:j.souza@ottocratesolver.com` com copy "Book a 10-minute demo"; oferta "30-day trial"; menção aos planos (Full — Offline mode — Layer suggestion) e atendimento em 3 clientes no trial; objeções comuns tratadas (preço vs. ROI, desconto à vista, Grupo Alke como usuário).

## T-008 — Montagem da página, landmarks, SEO e navegação [concluida]
- Refs: US-001, US-005, US-007, AC-001, AC-010, AC-011, AC-012, AC-017
- Arquivos: src/pages/index.astro, src/layouts/BaseLayout.astro, src/components/SiteNav.astro, src/components/SiteFooter.astro
- Esforço: alto
- Notas: um `<main>`, `<header>/<nav>/<footer>`; hierarquia de headings sem saltos; skip-link → #conteudo; title/description/og:*/canonical (og:image → /images/ se existir imagem adequada); nav com links About/Contact(mailto)/Login (https://ottocratesolver.com/login); gtag G-RQ9BZ490XR mantido; um único h1 vindo da Hero.

## T-009 — Suíte de testes dos critérios de aceite [concluida]
- Refs: US-001, US-002, US-003, US-004, US-005, US-006, US-007, US-008, AC-001, AC-002, AC-003, AC-004, AC-005, AC-006, AC-007, AC-008, AC-009, AC-010, AC-011, AC-012, AC-013, AC-014, AC-015, AC-016, AC-017, AC-018
- Arquivos: test/home.spec.ts
- Esforço: alto
- Notas: testes vitest lendo `dist/index.html` + CSS(s) compilados de `dist/`; um teste por critério com `@spec:AC-xxx` no título; contraste calculado a partir dos tokens `--fg`/`--bg`/`--accent` do CSS compilado; build do Astro é pré-condição (script `pretest` ou fixture que roda `astro build`); não enfraquecer asserções para passar.
