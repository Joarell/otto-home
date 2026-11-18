# Spec: Remake da página inicial da Otto — Astro + Cloudflare, WCAG 2.1 AA

> feature: web-page
> status: auditada

## Contexto

A Otto (Otto Crate Solver) é um software de design 3D de caixas (crates) para
fine art — galerias, museus, leilões e fine-art shippers. A dor central do
cliente: horas gastas desenhando e **redesenhando** crates a partir de listas
de obras que mudam até a véspera do envio, com retrabalho, stress e prazos
perdidos.

O Otto promete cotação em **30–45 minutos (vs. 2–6 horas)** e **30%+ de
produtividade**, com **775% de ROI** e payback em 6 semanas (fonte:
`1754787559-claudes-word-analysis.pdf`). O mercado global de arte é de ~US$ 65
bi/ano, com ~95.000 galerias e ~3.200 fine-art shippers; só 12% do mercado de
logística de arte está automatizado (fonte: `Market.pdf` e o relatório
competitivo, anexos nesta pasta).

Esta feature refaz a **página inicial** (hoje `public/index.html`, um HTML
monolítico de ~237 KB) como um site **Astro** compilado para assets estáticos,
servido pelo **Cloudflare Worker** existente. Mantém as **cores e os padrões
de fundo da marca** (grade blueprint, azul-escuro `#141E30` / `#003852`,
destaque rosa `#FC007A`, cinza `#BEBBBB`, tipografia Big Shoulders Stencil /
Mitr / Saira Semi Condensed). Boas práticas de UX/UI, nível **WCAG 2.1 AA**,
qualidade visual de alto padrão. Toda a **copy é reescrita em inglês** a
partir do brief comercial e das pesquisas (`brief.md`).

Escopo: **somente a home page completa**. `public/login/`, a rota `/otto` do
Worker e o bind `APP` (comentado) ficam intocados.

## Pesquisa

- `brief.md` — brief comercial original (movido de `spec.md`; copy nova deriva dele)
- `Market.pdf` — Art Basel/UBS + TEFAF 2023–2024 (mercado global, fairs, vendas online)
- `1754787559-claudes-word-analysis.pdf` — relatório competitivo Otto (TAM, ROI, GTM)
- Estado atual da marca: `public/stylehome.css` (tokens `--color3: #FC007A`,
  `--color9: #141E30`, `--dark-blue1: #003852`, `--bg-col: #BEBBBB`; fundo
  blueprint em `background-size: 100px 100px`)

## Histórias de usuário

### US-001 — Entender a proposta de valor em segundos

Como diretor/ops de uma galeria, museu, leilão ou fine-art shipper, quero
entender em poucos segundos o que o Otto faz e qual dor minha ele resolve,
para decidir se vale continuar na página.

#### AC-001 — Título principal único comunica crates e tempo

- **Dado** o site publicado
- **Quando** o visitante abre a home
- **Então** existe exatamente um `<h1>` visível que cita crates/caixas de fine art
- **E** o texto comunica economia de tempo ou produtividade

#### AC-002 — Hero mostra 30–45 min contra 2–6 horas

- **Dado** o site publicado
- **Quando** o visitante lê a hero
- **Então** a página exibe "30–45 minutes" (ou "30-45 minutes")
- **E** exibe "2–6 hours" (ou "2-6 hours") como o status quo que o Otto substitui

#### AC-003 — Seção de valor quantifica 30%+ de produtividade

- **Dado** o site publicado
- **Quando** o visitante rola a página
- **Então** a página exibe "30%" associado a ganho de produtividade/tempo

### US-002 — Avaliar o ROI antes de falar com vendas

Como decisor, quero ver números de retorno (ROI, payback, material) para
justificar a compra internamente.

#### AC-004 — Página exibe 775% de ROI e payback de 6 semanas

- **Dado** o site publicado
- **Quando** o visitante chega à seção de ROI
- **Então** a página exibe "775%"
- **E** exibe "6 weeks" (payback)

#### AC-005 — Página exibe a economia de 30–40% de material

- **Dado** o site publicado
- **Quando** o visitante lê os benefícios
- **Então** a página exibe "30–40%" (ou "30-40%") de economia de material

### US-003 — Confiar na Otto (prova social e dados de mercado)

Como visitante cético, quero ver evidências concretas (números de mercado,
caso real) para confiar antes de agendar uma conversa.

#### AC-006 — Dados de mercado citados na página

- **Dado** o site publicado
- **Quando** o visitante lê a seção de mercado/prova
- **Então** a página exibe "95,000" (galerias no mundo)
- **E** exibe "$2.8" (bilhões, mercado de logística de fine art)
- **E** exibe "3,200" (fine-art shippers no mundo)

#### AC-007 — Caso Grupo Alke presente como prova social

- **Dado** o site publicado
- **Quando** o visitante lê a seção de prova social
- **Então** a página menciona "Grupo Alke" (4 anos de uso em logística de fine art)

### US-004 — Converter (falar com o comercial / trial de 30 dias)

Como visitante convencido, quero um caminho claro para agendar 10 minutos com
o comercial, sem fricção.

#### AC-008 — CTA principal abre e-mail para o comercial

- **Dado** o site publicado
- **Quando** o visitante ativa o CTA principal
- **Então** existe um link `mailto:j.souza@ottocratesolver.com` visível na página
- **E** o texto do CTA oferece uma conversa curta (~10 minutes)

#### AC-009 — Oferta de trial de 30 dias exibida

- **Dado** o site publicado
- **Quando** o visitante lê a seção de planos/oferta
- **Então** a página exibe "30-day" (ou "30 days") de trial

### US-005 — Navegar sem barreiras (WCAG 2.1 AA)

Como visitante com deficiência visual ou motora, quero navegar a home só com
teclado e com leitor de tela, sem perder informação ou orientação.

#### AC-010 — Um único h1 e sem saltos de nível de heading

- **Dado** a home compilada (`dist/index.html`)
- **Quando** a estrutura de headings é inspecionada
- **Então** existe exatamente um `<h1>`
- **E** nenhum heading pula nível (ex.: h2 → h4)

#### AC-011 — Todas as imagens têm texto alternativo

- **Dado** a home compilada
- **Quando** todas as tags `<img>` são inspecionadas
- **Então** nenhuma tem `alt` vazio ou ausente (imagens decorativas usam `alt=""` explícito + `role="presentation"`)

#### AC-012 — Landmarks semânticos com um único main

- **Dado** a home compilada
- **Quando** o documento é inspecionado
- **Então** existem `<header>`, `<nav>`, exatamente um `<main>` e `<footer>`

#### AC-013 — Foco visível em todos os interativos

- **Dado** a home compilada e seus estilos
- **Quando** o CSS é inspecionado
- **Então** existe regra `:focus-visible` com `outline` diferente de `none`

#### AC-014 — Contraste AA nos tokens de texto e destaque

- **Dado** os tokens de cor definidos no CSS da home
- **Quando** a razão de contraste é calculada
- **Então** texto corrido (`--fg` sobre `--bg`) atinge ≥ 4.5:1
- **E** cor de destaque grande (`--accent` sobre `--bg`) atinge ≥ 3.0:1

### US-006 — Boa experiência em qualquer dispositivo (responsivo e leve)

Como visitante no celular ou notebook modesto, quero a home rápida e sem
rolagem horizontal.

#### AC-015 — Viewport e layout responsivo

- **Dado** a home compilada
- **Quando** o `<head>` e o CSS são inspecionados
- **Então** existe `<meta name="viewport">` com `width=device-width`
- **E** o CSS inclui ao menos uma media query com `max-width` ≤ 768px

#### AC-016 — Home compilada leve (< 150 KB de HTML)

- **Dado** o build Astro concluído
- **Quando** o tamanho de `dist/index.html` é medido
- **Então** o arquivo tem menos de 150 KB

### US-007 — Ser encontrado e compartilhado (SEO/social)

Como visitante que chega pelo Google ou por um link compartilhado, quero ver
um título e descrição corretos.

#### AC-017 — title, meta description e og tags presentes

- **Dado** a home compilada
- **Quando** o `<head>` é inspecionado
- **Então** existem `<title>` não vazio, `<meta name="description">` não vazio
- **E** existem `og:title`, `og:description` e `og:image`

### US-008 — Reconhecer a marca Otto (identidade preservada)

Como visitante recorrente, quero reconhecer a identidade visual da Otto no
remake.

#### AC-018 — Padrão blueprint e paleta da marca preservados

- **Dado** a home compilada e seus estilos
- **Quando** o CSS é inspecionado
- **Então** o fundo mantém o padrão blueprint (grade com `background-size: 100px 100px`)
- **E** o CSS referencia `#FC007A` (destaque) e `#141E30` (azul-escuro da marca)

## Suposições

- ASM-001 — O domínio de produção continua `ottocratesolver.com`; links de
  login apontam para `https://ottocratesolver.com/login` como hoje. **Status: confirmada** (fluxo atual do site).
- ASM-002 — Os números do relatório competitivo (775% ROI, payback 6 semanas,
  30–40% menos material, TAM $98,7 mi) e de mercado (95.000 galerias, $2,8 bi,
  3.200 shippers) podem ser publicados como estão. **Status: confirmada** (resposta do dono do produto).
- ASM-003 — O site passa a ser 100% estático via Astro (sem SSR); o Worker
  apenas serve os assets de `dist/`. **Status: confirmada** (resposta do dono do produto).
- ASM-004 — Google tag `G-RQ9BZ490XR` permanece no `<head>`. **Status: confirmada** (resposta do dono do produto).
- ASM-005 — A copy final é em inglês (mercados EUA/UK). **Status: confirmada** (resposta do dono do produto).
- ASM-006 — A rota `/otto` e o código do Worker em `src/index.ts` ficam
  intocados; o remake não altera o backend. O teste obsoleto
  `test/index.spec.ts` (espera "Hello, World!") é corrigido para refletir o
  comportamento real do Worker. **Status: confirmada** (resposta do dono do produto).

## Perguntas em aberto

- Nenhuma. Todas as decisões (CTA→mailto, gtag mantido, inglês, números
  publicáveis, Astro estático, escopo home) foram respondidas pelo dono do
  produto em 2026-11-18 e registradas acima.

## Fora de escopo

- `public/login/`, rota `/otto`, infra de leads/CRM, backend, i18n PT, novas
  páginas (preços, sobre) — apenas a home.
