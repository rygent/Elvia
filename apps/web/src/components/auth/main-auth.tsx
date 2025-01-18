'use client';

import { AuthenticationDialog } from '@/components/auth/authentication-form';
import { useMediaQuery } from '@/hooks/use-media-query';
import { authClient, signOut } from '@/lib/auth-client';
import { Button } from '@elvia/ui';

export function MainAuth() {
	const { data } = authClient.useSession();
	const isDesktop = useMediaQuery('(min-width: 768px)');

	if (!isDesktop) {
		return null;
	}

	if (data) {
		return (
			<Button variant="outline" className="bg-transparent text-base shadow-none" onClick={() => signOut()}>
				Logout
			</Button>
		);
	}

	return (
		<AuthenticationDialog asChild>
			<Button variant="outline" className="h-8 bg-transparent text-base shadow-none">
				Login
			</Button>
		</AuthenticationDialog>
	);
}
