import type { NextConfig } from 'next';
import createNextIntlPlugin from 'next-intl/plugin';

const nextConfig: NextConfig = {
	// Old project URLs, with and without the locale prefix
	redirects: async () => [
		{
			source: '/:locale(es|en)/projects/:type(design|develop)/:id*',
			destination: '/:locale/projects',
			permanent: true,
		},
		{
			source: '/projects/:type(design|develop)/:id*',
			destination: '/projects',
			permanent: true,
		},
	],
	images: {
		remotePatterns: [
			new URL('https://eu-central-1-shared-euc1-02.graphassets.com/**'),
		],
	},
};

const withNextIntl = createNextIntlPlugin();

export default withNextIntl(nextConfig);
