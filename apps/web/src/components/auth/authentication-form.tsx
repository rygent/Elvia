'use client';

import * as React from 'react';
import Link from 'next/link';
import { Elvia } from '@/components/icons';
import { signIn } from '@/lib/auth-client';
import {
	Button,
	Checkbox,
	Dialog,
	DialogClose,
	DialogContent,
	DialogDescription,
	DialogFooter,
	DialogHeader,
	DialogTitle,
	DialogTrigger,
	Drawer,
	DrawerClose,
	DrawerContent,
	DrawerDescription,
	DrawerFooter,
	DrawerHeader,
	DrawerTitle,
	DrawerTrigger,
	Spinner
} from '@elvia/ui';
import { cn } from '@elvia/utils';
import { DiscordIcon } from '@hugeicons/core-free-icons';
import { HugeiconsIcon } from '@hugeicons/react';

export function AuthenticationDialog({ children, ...props }: React.ComponentProps<typeof DialogTrigger>) {
	const [open, setOpen] = React.useState(false);
	const [checked, setChecked] = React.useState(false);

	return (
		<Dialog open={open} onOpenChange={setOpen}>
			<DialogTrigger {...props}>{children}</DialogTrigger>
			<DialogContent className="sm:max-w-106.25">
				<DialogHeader>
					<DialogTitle className="flex flex-col items-center gap-1 text-2xl">
						<Elvia className="h-11 w-11" />
						Log in
					</DialogTitle>
					<DialogDescription className="text-center">Please log in to your account to continue.</DialogDescription>
				</DialogHeader>
				<DialogFooter className="mx-auto flex flex-col! pt-0">
					<SignInButton disabled={!checked} />
					<div className="flex flex-row items-center gap-2 pt-2">
						<Checkbox id="accept" checked={checked} onCheckedChange={(state) => setChecked(Boolean(state))} />
						<p className="text-sm text-foreground/80">
							You agree to our{' '}
							<DialogClose asChild>
								<Link href="/legal/terms" className="underline underline-offset-4 hover:text-primary">
									Terms of Service
								</Link>
							</DialogClose>{' '}
							and{' '}
							<DialogClose asChild>
								<Link href="/legal/privacy" className="underline underline-offset-4 hover:text-primary">
									Privacy Policy
								</Link>
							</DialogClose>
							.
						</p>
					</div>
				</DialogFooter>
			</DialogContent>
		</Dialog>
	);
}

export function AuthenticationDrawer({ children, ...props }: React.ComponentProps<typeof DrawerTrigger>) {
	const [open, setOpen] = React.useState(false);
	const [checked, setChecked] = React.useState(false);

	return (
		<Drawer open={open} onOpenChange={setOpen}>
			<DrawerTrigger {...props}>{children}</DrawerTrigger>
			<DrawerContent>
				<DrawerHeader>
					<DrawerTitle className="flex flex-col items-center gap-1 text-2xl">
						<Elvia className="h-11 w-11" />
						Log in
					</DrawerTitle>
					<DrawerDescription className="text-center">Please log in to your account to continue.</DrawerDescription>
				</DrawerHeader>
				<DrawerFooter className="mx-auto pt-0">
					<SignInButton disabled={!checked} />
					<div className="flex flex-row items-center gap-2">
						<Checkbox id="accept" checked={checked} onCheckedChange={(state) => setChecked(Boolean(state))} />
						<p className="text-sm text-foreground/80">
							You agree to our{' '}
							<DrawerClose asChild>
								<Link href="/legal/terms" className="underline underline-offset-4 hover:text-primary">
									Terms of Service
								</Link>
							</DrawerClose>{' '}
							and{' '}
							<DrawerClose asChild>
								<Link href="/legal/privacy" className="underline underline-offset-4 hover:text-primary">
									Privacy Policy
								</Link>
							</DrawerClose>
							.
						</p>
					</div>
				</DrawerFooter>
			</DrawerContent>
		</Drawer>
	);
}

function SignInButton({ className, ...props }: React.ComponentProps<typeof Button>) {
	const [isLoading, setLoading] = React.useState(false);

	const handleSignIn = async () => {
		setLoading(true);
		await signIn();
	};

	return (
		<Button
			className={cn('w-full items-center bg-foreground text-background shadow-none hover:bg-foreground/80', className)}
			onClick={handleSignIn}
			{...props}
		>
			{isLoading ? (
				<>
					<Spinner />
					Loading...
				</>
			) : (
				<>
					<HugeiconsIcon icon={DiscordIcon} strokeWidth={2} />
					Sign In with Discord
				</>
			)}
		</Button>
	);
}
