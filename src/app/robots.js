import { SITE_URL } from '@/util/site';

export default function robots() {
    return {
        rules: [
            { userAgent: 'Googlebot', allow: '/' },
            { userAgent: '*', allow: '/' },
        ],
        sitemap: `${SITE_URL}/sitemap.xml`,
        host: SITE_URL,
    };
}
