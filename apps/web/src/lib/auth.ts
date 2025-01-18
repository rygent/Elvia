import { env } from '@/env';
import { prisma } from '@elvia/database';
import { betterAuth } from 'better-auth';
import { prismaAdapter } from 'better-auth/adapters/prisma';

export const auth = betterAuth({
	database: prismaAdapter(prisma, { provider: 'postgresql' }),
	socialProviders: {
		discord: {
			clientId: env.DISCORD_APPLICATION_ID,
			clientSecret: env.DISCORD_APPLICATION_SECRET
		}
	}
});
