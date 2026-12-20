export const SITE_URL = 'https://www.fardinkamal.com';
export const SITE_NAME = 'Fardin Kamal';

export function absoluteUrl(path = '/') {
    return new URL(path, SITE_URL).toString();
}

/** Turn CMS markdown/HTML into a clean, truncated meta description. */
export function metaDescription(content, fallback = '') {
    if (!content) return fallback;
    const text = String(content)
        .replace(/<[^>]*>/g, ' ')
        .replace(/[*_`>#]/g, ' ')
        .replace(/\s+/g, ' ')
        .trim();
    if (!text) return fallback;
    return text.length > 160 ? `${text.slice(0, 157).trimEnd()}…` : text;
}

/**
 * Shared metadata for indexable public pages.
 * Relative URLs are resolved against `metadataBase` in the root layout.
 */
export function pageMetadata({ title, description, path = '/', image = '/android-chrome-512x512.png' }) {
    return {
        title,
        description,
        alternates: { canonical: path },
        openGraph: {
            title: `${title} | ${SITE_NAME}`,
            description,
            url: path,
            siteName: SITE_NAME,
            images: [{ url: image, width: 512, height: 512, alt: `${SITE_NAME} logo` }],
            locale: 'en_US',
            type: 'website',
        },
        twitter: {
            card: 'summary_large_image',
            title: `${title} | ${SITE_NAME}`,
            description,
            images: [image],
        },
    };
}
