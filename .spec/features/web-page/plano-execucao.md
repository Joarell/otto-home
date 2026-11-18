# Plano de execução — web-page

> gerado por `onp-spec plano` em 2026-11-18 22:08 — NÃO edite à mão;
> mudou tasks.md ou a config? Regenere: `onp-spec plano web-page --paralelizar T-001,T-002,T-003,T-004,T-005,T-006,T-007`

## Resumo — o que vai acontecer

- **9 tarefa(s) pendente(s)**: 7 em 7 faixa(s) paralela(s) + 2 sequencial(is)
- **seleção do usuário**: paralelizar só T-001, T-002, T-003, T-004, T-005, T-006, T-007 — as demais rodam uma após a outra, ao final
- **1 faixa = 1 worktree + 1 branch + 1 janela de contexto limpa** — faixas não compartilham nenhum arquivo entre si
- prefere outra seleção ou uma após a outra? Regenere com `onp-spec plano web-page --paralelizar T-xxx,T-yyy` ou `--sequencial`
- tudo acontece na branch de trabalho `spec/web-page`; levar para a main é decisão sua

## Faixas e ondas

### Onda 1 — faixa-1 ∥ faixa-2 ∥ faixa-3

#### faixa-1 — branch `spec/web-page-faixa-1` — worktree `../onp-worktrees/otto-home-web-page-faixa-1`

| tarefa | título | modelo | esforço | arquivos |
|---|---|---|---|---|
| T-001 | Setup do Astro e pipeline de build/test | `claude-sonnet-5` | medium | `astro.config.mjs`, `package.json`, `wrangler.toml`, `tsconfig.json`, `test/index.spec.ts`, `src/index.ts`, `src/.prettierrc` |

#### faixa-2 — branch `spec/web-page-faixa-2` — worktree `../onp-worktrees/otto-home-web-page-faixa-2`

| tarefa | título | modelo | esforço | arquivos |
|---|---|---|---|---|
| T-002 | Design system da marca (CSS) | `claude-sonnet-5` | high | `src/styles/brand.css` |

#### faixa-3 — branch `spec/web-page-faixa-3` — worktree `../onp-worktrees/otto-home-web-page-faixa-3`

| tarefa | título | modelo | esforço | arquivos |
|---|---|---|---|---|
| T-003 | Hero e proposta de valor | `claude-sonnet-5` | high | `src/components/Hero.astro` |

### Onda 2 — faixa-4 ∥ faixa-5 ∥ faixa-6

#### faixa-4 — branch `spec/web-page-faixa-4` — worktree `../onp-worktrees/otto-home-web-page-faixa-4`

| tarefa | título | modelo | esforço | arquivos |
|---|---|---|---|---|
| T-004 | Seção ROI / business case | `claude-sonnet-5` | medium | `src/components/Roi.astro` |

#### faixa-5 — branch `spec/web-page-faixa-5` — worktree `../onp-worktrees/otto-home-web-page-faixa-5`

| tarefa | título | modelo | esforço | arquivos |
|---|---|---|---|---|
| T-005 | Seção de dados de mercado | `claude-sonnet-5` | medium | `src/components/MarketProof.astro` |

#### faixa-6 — branch `spec/web-page-faixa-6` — worktree `../onp-worktrees/otto-home-web-page-faixa-6`

| tarefa | título | modelo | esforço | arquivos |
|---|---|---|---|---|
| T-006 | Storytelling e prova social (Grupo Alke) | `claude-sonnet-5` | medium | `src/components/CaseStudy.astro` |

### Onda 3 — faixa-7

#### faixa-7 — branch `spec/web-page-faixa-7` — worktree `../onp-worktrees/otto-home-web-page-faixa-7`

| tarefa | título | modelo | esforço | arquivos |
|---|---|---|---|---|
| T-007 | Oferta, trial e CTA de conversão | `claude-sonnet-5` | medium | `src/components/OfferCta.astro` |

## Tarefas sequenciais (após as ondas, na árvore principal)

| tarefa | título | modelo | esforço | por que sequencial |
|---|---|---|---|---|
| T-008 | Montagem da página, landmarks, SEO e navegação | `claude-sonnet-5` | high | fora da seleção do usuário |
| T-009 | Suíte de testes dos critérios de aceite | `claude-sonnet-5` | high | fora da seleção do usuário |

## Gestão de branches e commits

1. branch de trabalho `spec/web-page` criada do ponto atual (se ainda não existir)
2. cada faixa nasce dela como branch própria e roda no seu worktree — **1 tarefa = 1 commit** (`T-xxx feature: título`)
3. terminou a onda → merge `--no-ff` de cada faixa de volta, na ordem; conflito interrompe a faixa e pede resolução humana
4. faixa mesclada → worktree removido, branch apagada, tarefa marcada `[concluida]` no tasks.md
5. gate final na branch de trabalho: `onp-spec verify web-page` + `onp-spec audit --ci` — **exit 0 ou não está pronto**

## Como executar

### ▶ Execução — Claude Code headless

```bash
bash .spec/features/web-page/executar-tarefas.sh
```

Cada faixa roda `claude -p` com **janela de contexto limpa**, no seu worktree, com
`--model` e `--effort` já definidos por tarefa e permissões `acceptEdits`. Os prompts exatos estão
embutidos no script — quer rodar uma faixa na mão, é só copiá-los de lá.
Logs: `../onp-worktrees/otto-home-web-page-logs/`.

### 📣 Acompanhamento — tabela + resumo no chat (a cada 1 min)

O script roda em **background**: o agente AVISA o usuário antes de iniciar e,
enquanto roda, posta no chat a cada ~1 minuto a **tabela de andamento** (qual
tarefa está rodando, qual não está, o que concluiu/falhou) junto com o
**resumo geral de andamento** (escrito por IA; sem IA, o motor resume). Ao
final, o usuário recebe o resumo completo da execução. A qualquer momento:

```bash
onp-spec resumo web-page --tabela   # a tabela de andamento
onp-spec resumo web-page            # o resumo em texto
```

