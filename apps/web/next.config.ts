import { type NextConfig } from 'next';
// @ts-expect-error @prisma/nextjs-monorepo-workaround-plugin is not typed
import { PrismaPlugin } from '@prisma/nextjs-monorepo-workaround-plugin';
import { createMDX } from 'fumadocs-mdx/next';
import '@/env';

const nextConfig = {
	pageExtensions: ['md', 'mdx', 'ts', 'tsx'],
	reactStrictMode: false,
	poweredByHeader: false,
	webpack(config, { isServer }) {
		if (isServer) {
			config.plugins = [...config.plugins, new PrismaPlugin()];
		}

		return config;
	},
	transpilePackages: ['@elvia/database', '@elvia/ui', '@elvia/utils']
} satisfies NextConfig;

const withMDX = createMDX();

export default withMDX(nextConfig);
