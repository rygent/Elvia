'use client';

import { AuthenticationDrawer } from '@/components/auth/authentication-form';
import { useMediaQuery } from '@/hooks/use-media-query';
import { authClient, signOut } from '@/lib/auth-client';
import { Button } from '@elvia/ui';

export function MobileAuth() {
	const { data } = authClient.useSession();
	const isDesktop = useMediaQuery('(min-width: 768px)');

	if (isDesktop) {
		return null;
	}

	if (data) {
		return (
			<Button
				variant="default"
				className="w-full bg-foreground text-base text-background shadow-none hover:bg-foreground/80"
				onClick={() => signOut()}
			>
				Logout
			</Button>
		);
	}

	return (
		<AuthenticationDrawer asChild>
			<Button
				variant="default"
				className="w-full bg-foreground text-base text-background shadow-none hover:bg-foreground/80"
			>
				Login
			</Button>
		</AuthenticationDrawer>
	);
}
