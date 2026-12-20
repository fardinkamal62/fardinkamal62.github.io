import Link from 'next/link';

const links = [
    { label: 'Home', href: '/' },
    { label: 'Projects', href: '/projects' },
    { label: 'Blogs', href: '/blogs' },
    { label: 'Principles', href: '/principles' },
];

export default function SiteFooter() {
    return (
        <footer className="border-t border-neutral-200 dark:border-neutral-800 mt-24">
            <div className="max-w-7xl mx-auto px-4 py-10 flex flex-col sm:flex-row items-center justify-between gap-4">
                <p className="text-sm text-neutral-600 dark:text-neutral-400">
                    Fardin Kamal — Software Engineer
                </p>
                <nav aria-label="Footer" className="flex flex-wrap items-center justify-center gap-6">
                    {links.map((link) => (
                        <Link
                            key={link.href}
                            href={link.href}
                            className="text-sm text-neutral-600 dark:text-neutral-400 hover:text-primary-600 hover:underline"
                        >
                            {link.label}
                        </Link>
                    ))}
                </nav>
            </div>
        </footer>
    );
}
