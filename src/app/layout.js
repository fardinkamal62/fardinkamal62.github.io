import {Quicksand} from 'next/font/google';

import './globals.css';

import {ThemeProvider} from "@/components/ThemeProvider";
import { Analytics } from "@vercel/analytics/react";
import { SITE_NAME, SITE_URL } from "@/util/site";

const quickSand = Quicksand({subsets: ['latin'], variable: '--font-quick-sand', weight: '400', display: 'swap'})

const description = 'Official website of Fardin Kamal. Explore projects, blogs, experience, and achievements.';

export const metadata = {
    metadataBase: new URL(SITE_URL),
    title: {
        default: `${SITE_NAME} | Software Engineer`,
        template: `%s | ${SITE_NAME}`,
    },
    description,
    keywords: ['Fardin Kamal', 'Software Engineer', 'Developer', 'Blogger', 'Portfolio', 'Projects', 'Blogs', 'Experience', 'Achievements'],
    robots: { index: true, follow: true },
    icons: {
        icon: [
            { url: '/favicon.ico' },
            { url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
            { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
        ],
        apple: [{ url: '/apple-touch-icon.png' }],
    },
    verification: {
        google: '833bbe69f3e327b7',
    },
    openGraph: {
        title: `${SITE_NAME} | Software Engineer`,
        description,
        url: SITE_URL,
        siteName: SITE_NAME,
        images: [
            {
                url: '/android-chrome-512x512.png',
                width: 512,
                height: 512,
                alt: `${SITE_NAME} logo`,
            },
        ],
        locale: 'en_US',
        type: 'website',
    },
    twitter: {
        card: 'summary_large_image',
        title: `${SITE_NAME} | Software Engineer`,
        description,
        images: ['/android-chrome-512x512.png'],
    },
}

export default function RootLayout({children}) {
    return (
        <html lang="en" suppressHydrationWarning>
        <body className={`${quickSand.className} bg-white dark:bg-black dark:text-white`}>
            <ThemeProvider attribute={'class'}>
                {children}
                <Analytics />
            </ThemeProvider>
        </body>
        </html>
    )
}
