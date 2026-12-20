import Link from 'next/link';

import { absoluteUrl } from '@/util/site';

/**
 * @param {Array<{label: string, href: string}>} items - ordered trail; the last item is the current page.
 */
export default function Breadcrumbs({ items, className = '' }) {
    if (!items?.length) return null;

    const jsonLd = {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: items.map((item, index) => ({
            '@type': 'ListItem',
            position: index + 1,
            name: item.label,
            item: absoluteUrl(item.href),
        })),
    };

    return (
        <nav aria-label="Breadcrumb" className={`mb-6 text-sm ${className}`}>
            <ol className="flex flex-wrap items-center gap-2 text-neutral-500 dark:text-neutral-400">
                {items.map((item, index) => {
                    const isLast = index === items.length - 1;
                    return (
                        <li key={`${item.label}-${index}`} className="flex items-center gap-2">
                            {index > 0 && <span aria-hidden="true">/</span>}
                            {isLast ? (
                                <span aria-current="page" className="font-medium text-neutral-700 dark:text-neutral-200">
                                    {item.label}
                                </span>
                            ) : (
                                <Link href={item.href} className="hover:text-primary-600 hover:underline">
                                    {item.label}
                                </Link>
                            )}
                        </li>
                    );
                })}
            </ol>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }}
            />
        </nav>
    );
}
