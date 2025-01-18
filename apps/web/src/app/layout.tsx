import * as React from 'react';
import { type Metadata, type Viewport } from 'next';
import { fontHeading, fontMono, fontSans } from '@/lib/fonts';
import { Provider } from '@/app/provider';
import { siteConfig } from '@/config';
import { Toaster } from '@elvia/ui';
import { cn } from '@elvia/utils';
import { Analytics } from '@vercel/analytics/next';
import { SpeedInsights } from '@vercel/speed-insights/next';
import '@/styles/globals.css';

export const metadata: Metadata = {
	metadataBase: new URL(siteConfig.global.url),
	title: {
		default: siteConfig.global.name,
		template: `%s | ${siteConfig.global.name}`
	},
	alternates: {
		canonical: '/'
	},
	description: siteConfig.global.description,
	keywords: siteConfig.global.keywords,
	authors: siteConfig.global.authors,
	creator: siteConfig.global.creator,
	openGraph: {
		type: 'website',
		locale: 'en_US',
		url: siteConfig.global.url,
		title: siteConfig.global.title,
		description: siteConfig.global.description,
		siteName: siteConfig.global.name
	},
	robots: {
		index: true,
		follow: true,
		googleBot: {
			index: true,
			follow: true,
			'max-video-preview': -1,
			'max-image-preview': 'large',
			'max-snippet': -1
		}
	},
	twitter: {
		card: 'summary_large_image',
		title: siteConfig.global.name,
		description: siteConfig.global.description,
		creator: `@${siteConfig.global.creator}`
	},
	icons: {
		icon: '/favicon.ico',
		shortcut: '/favicon-32x32.png',
		apple: '/apple-touch-icon.png'
	}
};

export const viewport: Viewport = {
	themeColor: [
		{ media: '(prefers-color-scheme: light)', color: '#ffffff' },
		{ media: '(prefers-color-scheme: dark)', color: '#0a0a0a' }
	]
};

export default function RootLayout({ children }: Readonly<React.PropsWithChildren>) {
	return (
		<html lang="en" suppressHydrationWarning>
			<head />
			<body
				className={cn(`font-sans antialiased`, fontSans.variable, fontMono.variable, fontHeading.variable)}
				suppressHydrationWarning
			>
				<Provider>
					{children}
					<Toaster richColors />
				</Provider>
				<Analytics />
				<SpeedInsights />
			</body>
		</html>
	);
}
