import tailwindcss from '@tailwindcss/vite';
import adapter from '@sveltejs/adapter-node';
import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig, type Plugin } from 'vite';

function safeFetchOverridePlugin(): Plugin {
	return {
		name: 'safe-sveltekit-fetch-override',
		enforce: 'pre',
		transform(code, id) {
			if (!id.replaceAll('\\', '/').includes('@sveltejs/kit/src/runtime/client/fetcher.js')) {
				return null;
			}
			const patched = code.replace(
				/if \(DEV && BROWSER\) \{[\s\S]*?return native_fetch\(input, init\);\s*\};\s*\} else if \(BROWSER\) \{[\s\S]*?return native_fetch\(input, init\);\s*\};\s*\}/,
				(block) =>
					`try {\n${block}\n} catch {\n\t// Ignore getter-only window.fetch in sandboxed iframe environments\n}`
			);
			return patched !== code ? { code: patched, map: null } : null;
		}
	};
}

export default defineConfig({
	server: {
		host: '0.0.0.0',
		port: 3000,
		allowedHosts: true,
		hmr: false,
		watch: {
			ignored: ['**/.svelte-kit/generated/shared/**']
		}
	},
	plugins: [
		safeFetchOverridePlugin(),
		tailwindcss(),
		sveltekit({
			compilerOptions: {
				// Force runes mode for the project, except for libraries. Can be removed in svelte 6.
				runes: ({ filename }) =>
					filename.split(/[/\\]/).includes('node_modules') ? undefined : true
			},

			adapter: adapter({
				out: '../build'
			})
		})
	]
});
