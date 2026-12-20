import { getBlogs, getProjects, entrySlug } from '@/util/content';
import { SITE_URL } from '@/util/site';

export const dynamic = 'force-dynamic';

function lastModified(entry) {
    const value = entry?.updatedAt || entry?.createdAt;
    if (!value) return new Date();
    const date = new Date(value);
    return Number.isNaN(date.getTime()) ? new Date() : date;
}

export default async function sitemap() {
    let projects = [];
    let blogs = [];

    try {
        [projects, blogs] = await Promise.all([getProjects(), getBlogs()]);
    } catch (error) {
        console.error('[sitemap]', error);
    }

    const now = new Date();
    const staticPages = [
        { url: SITE_URL, lastModified: now, changeFrequency: 'monthly', priority: 1 },
        { url: `${SITE_URL}/projects`, lastModified: now, changeFrequency: 'weekly', priority: 0.8 },
        { url: `${SITE_URL}/blogs`, lastModified: now, changeFrequency: 'weekly', priority: 0.8 },
        { url: `${SITE_URL}/principles`, lastModified: now, changeFrequency: 'monthly', priority: 0.6 },
    ];

    const detailPages = [...projects, ...blogs]
        .map((entry) => {
            const slug = entrySlug(entry);
            if (!slug) return null;
            const section = String(entry._key).startsWith('project:') ? 'projects' : 'blogs';
            return {
                url: `${SITE_URL}/${section}/${slug}`,
                lastModified: lastModified(entry),
                changeFrequency: 'monthly',
                priority: 0.6,
            };
        })
        .filter(Boolean);

    return [...staticPages, ...detailPages];
}
