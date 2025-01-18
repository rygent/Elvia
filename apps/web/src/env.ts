import { createEnv } from '@t3-oss/env-nextjs';
import { z } from 'zod';

export const env = createEnv({
	server: {
		DISCORD_APPLICATION_SECRET: z.string(),

		BETTER_AUTH_URL: z.preprocess(
			(string) => process.env.VERCEL_URL ?? string,
			process.env.VERCEL_URL ? z.string() : z.url().optional()
		),
		BETTER_AUTH_SECRET: process.env.NODE_ENV === 'production' ? z.string() : z.string().optional(),

		BETTERSTACK_API_KEY: z.string()
	},
	shared: {
		DISCORD_APPLICATION_ID: z.string().min(17).max(20)
	},
	runtimeEnv: {
		DISCORD_APPLICATION_ID: process.env.DISCORD_APPLICATION_ID,
		DISCORD_APPLICATION_SECRET: process.env.DISCORD_APPLICATION_SECRET,

		BETTER_AUTH_URL: process.env.BETTER_AUTH_URL,
		BETTER_AUTH_SECRET: process.env.BETTER_AUTH_SECRET,

		BETTERSTACK_API_KEY: process.env.BETTERSTACK_API_KEY
	},
	skipValidation: process.env.SKIP_ENV_VALIDATION === 'true'
});
