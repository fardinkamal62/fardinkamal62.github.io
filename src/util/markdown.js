import { marked } from 'marked';

const escapeHtml = (value) => String(value ?? '').replace(/[&<>"']/g, (char) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;',
}[char]));

const OPTIMIZED_HOSTS = ['i.ibb.co', 'i.ibb.co.com', 'avatars.githubusercontent.com', 'img.icons8.com'];

/** Serve CMS images through Next's optimizer so browsers get WebP. */
function optimizedSrc(src) {
    if (!src || src.startsWith('/_next/image')) return src;

    try {
        const url = new URL(src);
        const allowed = OPTIMIZED_HOSTS.includes(url.hostname) || url.hostname.endsWith('.fbcdn.net');
        return allowed ? `/_next/image?url=${encodeURIComponent(src)}&w=1080&q=75` : src;
    } catch {
        return src;
    }
}

/** Add alt text and lazy loading to raw <img> tags embedded in CMS markdown. */
function enhanceRawImages(html, altFallback) {
    return html.replace(/<img\b([^>]*)>/gi, (tag, attributes) => {
        let next = attributes;

        if (!/\balt\s*=/i.test(next)) {
            next = ` alt="${escapeHtml(altFallback)}"${next}`;
        }
        if (!/\bloading\s*=/i.test(next)) {
            next = ` loading="lazy"${next}`;
        }
        if (!/\bdecoding\s*=/i.test(next)) {
            next = ` decoding="async"${next}`;
        }
        next = next.replace(/\bsrc\s*=\s*(["'])(.*?)\1/i, (_, quote, src) => `src=${quote}${optimizedSrc(src)}${quote}`);

        return `<img${next}>`;
    });
}

/**
 * Render CMS markdown with an alt-text fallback for every image.
 * `altFallback` should describe the surrounding content (e.g. the post title).
 */
export function renderMarkdown(content, altFallback = 'Illustration') {
    if (!content) return '';

    const renderer = new marked.Renderer();
    renderer.image = ({ href, title, text }) => {
        const alt = text?.trim() || altFallback;
        const titleAttribute = title ? ` title="${escapeHtml(title)}"` : '';
        return `<img src="${escapeHtml(optimizedSrc(href))}" alt="${escapeHtml(alt)}"${titleAttribute} loading="lazy" decoding="async" />`;
    };

    return enhanceRawImages(marked.parse(content, { renderer }), altFallback);
}
