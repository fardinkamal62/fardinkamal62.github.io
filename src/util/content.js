import 'server-only';

import * as database from '@/util/db';

const LIMIT = 100;

async function safe(fn, fallback) {
    try {
        return await fn();
    } catch (error) {
        console.error('[content]', error);
        return fallback;
    }
}

export async function getEntry(key) {
    const entries = await database.get('data', { _key: key }, 1);
    return entries?.[0] ?? null;
}

export async function getEntries(pattern, limit = LIMIT) {
    return database.get('data', { _key: { $regex: pattern } }, limit, { precedence: 1 });
}

export const getProjects = (limit = LIMIT) => getEntries('^project:', limit);
export const getBlogs = (limit = LIMIT) => getEntries('^blog:', limit);

export const getProject = (slug) => getEntry(`project:${slug}`);
export const getBlog = (slug) => getEntry(`blog:${slug}`);

export function entrySlug(entry) {
    return String(entry?._key ?? '').split(':')[1] ?? '';
}

/**
 * Everything the home page needs, fetched on the server so crawlers and
 * first paint receive real content instead of empty skeletons.
 */
export async function getHomeContent() {
    const [projects, blogs, tagline, oneliner, description, tools, work] = await Promise.all([
        safe(() => getEntries('^project:', 2), []),
        safe(() => getEntries('^blog:', 2), []),
        safe(() => getEntry('about:tagline'), null),
        safe(() => getEntry('about:oneliner'), null),
        safe(() => getEntry('about:description'), null),
        safe(() => getEntry('about:experience:tools'), null),
        safe(() => getEntry('about:experience:work'), null),
    ]);

    return {
        projects,
        blogs,
        tagline: tagline?.content ?? '',
        oneLiner: oneliner?.content ?? '',
        description: description?.content ?? '',
        tools: tools ?? {},
        work: work?.content ?? [],
    };
}
