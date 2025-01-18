import { toast } from '@elvia/ui';
import { createAuthClient } from 'better-auth/react';

export const authClient = createAuthClient();

export async function signIn() {
	const { error } = await authClient.signIn.social({ provider: 'discord' });

	if (error) {
		toast.error(error.message);
	}
}

export async function signOut() {
	const data = await authClient.signOut();
	return data;
}
