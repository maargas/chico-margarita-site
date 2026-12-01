// @ts-check
import { defineConfig } from 'astro/config';
import { loadEnv } from 'vite';
import sanity from '@sanity/astro';
import react from '@astrojs/react';

const env = loadEnv(process.env.NODE_ENV ?? 'development', process.cwd(), '');
const projectId = env.PUBLIC_SANITY_PROJECT_ID;

export default defineConfig({
  site: 'https://chicomargarita.com',
  i18n: {
    defaultLocale: 'pt',
    locales: ['pt', 'en'],
    routing: { prefixDefaultLocale: false },
  },
  // O Sanity só é ativado quando o .env tiver o ID do projeto.
  // Sem ele, o site usa os dados locais de src/data/pecas.json.
  integrations: projectId
    ? [
        sanity({
          projectId,
          dataset: env.PUBLIC_SANITY_DATASET || 'production',
          useCdn: false,
          apiVersion: '2026-11-01',
          studioBasePath: '/admin',
        }),
        react(),
      ]
    : [],
});
