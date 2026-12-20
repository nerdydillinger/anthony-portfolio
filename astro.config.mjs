// @ts-check

import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import { defineConfig, fontProviders } from 'astro/config';
import { PROFILE } from './src/profile.ts';

// https://astro.build/config
export default defineConfig({
	site: 'https://alr.io',
	integrations: [
		mdx(),
		// Keep /about out of the sitemap until the bio in src/profile.ts is filled in.
		sitemap({ filter: (page) => PROFILE.aboutBio.length > 0 || !page.endsWith('/about/') }),
	],
	fonts: [
		{
			provider: fontProviders.local(),
			name: 'Atkinson',
			cssVariable: '--font-atkinson',
			fallbacks: ['sans-serif'],
			options: {
				variants: [
					{
						src: ['./src/assets/fonts/atkinson-regular.woff'],
						weight: 400,
						style: 'normal',
						display: 'swap',
					},
					{
						src: ['./src/assets/fonts/atkinson-bold.woff'],
						weight: 700,
						style: 'normal',
						display: 'swap',
					},
				],
			},
		},
	],
});
