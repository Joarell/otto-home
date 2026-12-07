import { defineWorkspace, defineConfig } from 'vitest/config';
import { defineWorkersConfig } from '@cloudflare/vitest-pool-workers/config';

export default defineWorkspace([
	defineConfig({
		test: {
			name: 'node',
			environment: 'node',
			include: ['test/home.spec.ts'],
		},
	}),
	defineWorkersConfig({
		test: {
			name: 'workers',
			include: ['test/index.spec.ts'],
			poolOptions: {
				workers: {
					wrangler: { configPath: './wrangler.toml' },
				},
			},
		},
	}),
]);
