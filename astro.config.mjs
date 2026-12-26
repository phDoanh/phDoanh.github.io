import { defineConfig, fontProviders } from 'astro/config';
import sitemap from '@astrojs/sitemap';

const sansFallback = ['Hiragino Sans', 'Yu Gothic UI', 'Noto Sans JP', 'sans-serif'];
const monoFallback = ['Hiragino Sans', 'Yu Gothic UI', 'Noto Sans JP', 'monospace'];
const font = {
  provider: fontProviders.fontsource(),
  styles: ['normal'],
  subsets: ['latin', 'vietnamese'],
  formats: ['woff2'],
  display: 'swap',
};

export default defineConfig({
  site: 'https://phdoanh.github.io',
  output: 'static',
  compressHTML: true,
  integrations: [
    sitemap({
      i18n: {
        defaultLocale: 'en',
        locales: { en: 'en', vi: 'vi', ja: 'ja' },
      },
    }),
  ],
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'vi', 'ja'],
    routing: { prefixDefaultLocale: false },
  },
  fonts: [
    { ...font, name: 'Space Grotesk', cssVariable: '--font-heading', weights: [600], fallbacks: sansFallback },
    { ...font, name: 'IBM Plex Sans', cssVariable: '--font-body', weights: [400, 600], fallbacks: sansFallback },
    { ...font, name: 'JetBrains Mono', cssVariable: '--font-mono', weights: [400], fallbacks: monoFallback },
    { ...font, name: 'Montserrat Underline', cssVariable: '--font-logo', weights: [700], fallbacks: ['sans-serif'] },
  ],
});
