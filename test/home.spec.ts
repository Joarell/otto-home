/**
 * @file test/home.spec.ts — prova executável da Spec "web-page" (remake da home).
 * Cada teste carrega @spec:AC-xxx no título — é assim que o onp-spec verify/audit
 * sabe que o critério de aceite está coberto.
 *
 * Pré-condição: `npx astro build` antes do vitest (o onpspec.config.json já encadeia).
 * Os testes leem o resultado compilado em dist/ — nunca o fonte.
 */
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { describe, it, expect } from 'vitest';

const root = process.cwd();
const html = readFileSync(join(root, 'dist/index.html'), 'utf8');
const cssFile = readdirSync(join(root, 'dist/_astro')).find((f) => f.endsWith('.css'))!;
const css = readFileSync(join(root, 'dist/_astro', cssFile), 'utf8');
const lower = html.toLowerCase();
const cssLower = css.toLowerCase();

// ---------- helpers ----------
function luminance(hex: string): number {
	const h = hex.replace('#', '');
	const full = h.length === 3 ? h.split('').map((c) => c + c).join('') : h;
	const [r, g, b] = [0, 2, 4].map((i) => parseInt(full.slice(i, i + 2), 16) / 255);
	const lin = (c: number) => (c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4));
	return 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
}
function contrast(fg: string, bg: string): number {
	const [l1, l2] = [luminance(fg), luminance(bg)];
	const [light, dark] = l1 >= l2 ? [l1, l2] : [l2, l1];
	return (light + 0.05) / (dark + 0.05);
}
function token(name: string): string {
	const m = new RegExp(`--${name}:\\s*(#[0-9a-fA-F]{3,8})`).exec(css);
	if (!m) throw new Error(`token --${name} não encontrado no CSS compilado`);
	return m[1];
}
/** remove tags para inspecionar texto/heading order */
function stripTags(s: string): string {
	return s.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
}

describe('web-page — remake da home', () => {
	it('AC-001: um único <h1> cita crates e tempo/produtividade @spec:AC-001', () => {
		const h1s = [...html.matchAll(/<h1[^>]*>([\s\S]*?)<\/h1>/gi)].map((m) => stripTags(m[1]));
		expect(h1s).toHaveLength(1);
		expect(h1s[0].toLowerCase()).toMatch(/crate/);
		expect(h1s[0].toLowerCase()).toMatch(/minute|time|productivity|midnight|faster|less/);
	});

	it('AC-002: hero exibe 30–45 minutes contra 2–6 hours @spec:AC-002', () => {
		expect(lower).toMatch(/30–45 minutes|30-45 minutes/);
		expect(lower).toMatch(/2–6 hours|2-6 hours/);
	});

	it('AC-003: página exibe 30%+ de produtividade @spec:AC-003', () => {
		expect(html).toContain('30%');
	});

	it('AC-004: página exibe 775% de ROI e payback de 6 weeks @spec:AC-004', () => {
		expect(html).toContain('775%');
		expect(lower).toMatch(/6 weeks/);
	});

	it('AC-005: página exibe economia de 30–40% de material @spec:AC-005', () => {
		expect(lower).toMatch(/30–40%|30-40%/);
	});

	it('AC-006: dados de mercado 95,000 galerias, 3,200 shippers, $2.8 bilhões @spec:AC-006', () => {
		expect(html).toContain('95,000');
		expect(html).toContain('3,200');
		expect(html).toContain('$2.8');
	});

	it('AC-007: caso Grupo Alke presente como prova social @spec:AC-007', () => {
		expect(html).toContain('Grupo Alke');
	});

	it('AC-008: CTA principal é mailto para o comercial com texto ~10-minute @spec:AC-008', () => {
		const mailto = [...html.matchAll(/<a[^>]+href="(mailto:[^"]+)"[^>]*>([\s\S]*?)<\/a>/gi)];
		expect(mailto.length).toBeGreaterThan(0);
		expect(mailto.some((m) => m[1] === 'mailto:j.souza@ottocratesolver.com')).toBe(true);
		expect(mailto.some((m) => /10[- ]minute/i.test(stripTags(m[2])))).toBe(true);
	});

	it('AC-009: oferta de trial de 30 dias exibida @spec:AC-009', () => {
		expect(lower).toMatch(/30-day|30 days/);
	});

	it('AC-010: exatamente um <h1> e nenhum salto de nível de heading @spec:AC-010', () => {
		const levels = [...html.matchAll(/<h([1-6])[\s>]/gi)].map((m) => Number(m[1]));
		expect(levels.filter((l) => l === 1)).toHaveLength(1);
		let prev = 1;
		for (const level of levels) {
			expect(level, `heading h${level} pulou nível (anterior h${prev})`).toBeLessThanOrEqual(
				prev + 1,
			);
			prev = level;
		}
	});

	it('AC-011: todas as <img> têm alt não vazio (ou decorativa com role=presentation) @spec:AC-011', () => {
		const imgs = [...html.matchAll(/<img[^>]*>/gi)].map((m) => m[0]);
		expect(imgs.length).toBeGreaterThan(0);
		for (const img of imgs) {
			const alt = /alt="([^"]*)"/i.exec(img)?.[1];
			const decorative = /role="presentation"/i.test(img);
			expect(alt, `img sem alt: ${img}`).toBeDefined();
			if (alt === '') expect(decorative, `img alt="" sem role=presentation: ${img}`).toBe(true);
		}
	});

	it('AC-012: landmarks semânticos com um único <main> @spec:AC-012', () => {
		expect(html).toMatch(/<header[\s>]/i);
		expect(html).toMatch(/<nav[\s>]/i);
		expect([...html.matchAll(/<main[\s>]/gi)]).toHaveLength(1);
		expect(html).toMatch(/<footer[\s>]/i);
	});

	it('AC-013: CSS inclui :focus-visible com outline visível (≠ none) @spec:AC-013', () => {
		const m = /:focus-visible\s*{[^}]*}/s.exec(cssLower);
		expect(m, 'regra :focus-visible não encontrada no CSS compilado').not.toBeNull();
		expect(m![0]).toMatch(/outline:\s*(?!none)[^;]*solid|outline:\s*3px/);
		expect(m![0]).not.toMatch(/outline:\s*none/);
	});

	it('AC-014: contraste AA — --fg/--bg ≥ 4.5 e --accent/--bg ≥ 3.0 @spec:AC-014', () => {
		const bg = token('bg');
		const fg = token('fg');
		const accent = token('accent');
		expect(contrast(fg, bg)).toBeGreaterThanOrEqual(4.5);
		expect(contrast(accent, bg)).toBeGreaterThanOrEqual(3.0);
	});

	it('AC-015: meta viewport + media query max-width ≤ 768px @spec:AC-015', () => {
		expect(html).toMatch(/<meta[^>]+name="viewport"[^>]+width=device-width/i);
		const widths = [...css.matchAll(/max-width:\s*(\d+)px/g)].map((m) => Number(m[1]));
		expect(widths.some((w) => w <= 768)).toBe(true);
	});

	it('AC-016: dist/index.html pesa menos de 150 KB @spec:AC-016', () => {
		expect(statSync(join(root, 'dist/index.html')).size).toBeLessThan(150 * 1024);
	});

	it('AC-017: title, meta description e og tags presentes @spec:AC-017', () => {
		expect(/<title>[^<]{10,}<\/title>/i.exec(html), 'title curto ou ausente').not.toBeNull();
		expect(/<meta[^>]+name="description"[^>]+content="[^"]{20,}"/i.exec(html)).not.toBeNull();
		expect(html).toMatch(/property="og:title"/i);
		expect(html).toMatch(/property="og:description"/i);
		expect(html).toMatch(/property="og:image"/i);
	});

	it('AC-018: identidade preservada — blueprint grid, #FC007A, #141E30 @spec:AC-018', () => {
		expect(cssLower).toMatch(/background-size:\s*100px 100px/);
		expect(cssLower).toContain('#fc007a');
		expect(cssLower).toContain('#141e30');
	});
});
