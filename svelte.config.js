import adapter from '@sveltejs/adapter-auto';
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';

/** @type {import('@sveltejs/kit').Config} */
const config = {
	preprocess: vitePreprocess(),

	compilerOptions: {
		runes: true
	},

	// IMPORTANT ⚡
	// taruh di root, bukan di dalam kit
	extensions: ['.svelte'],

	experimental: {
		prebundleSvelteLibraries: true
	},

	kit: {
		adapter: adapter()
	}
};

export default config;
