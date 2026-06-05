import adapter from '@sveltejs/adapter-static';
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';

/** @type {import('@sveltejs/kit').Config} */
const config = {
    // Consult https://svelte.dev/docs/kit/integrations
    // for more information about preprocessors
    preprocess: vitePreprocess(),

    kit: {
        // adapter-auto only supports some environments, see https://svelte.dev/docs/kit/adapter-auto for a list.
        // If your environment is not supported, or you settled on a specific environment, switch out the adapter.
        // See https://svelte.dev/docs/kit/adapters for more information about adapters.
        adapter: adapter({
            fallback: null
        }
        ),
        paths: {
            // On GitHub Pages a project site is served from /<repo>/.
            // The deploy workflow sets BASE_PATH; locally it defaults to ''.
            base: process.env.BASE_PATH || ''
        },
        prerender: {
            entries: ['*'] // Include everything

        }
    }
};

export default config;
