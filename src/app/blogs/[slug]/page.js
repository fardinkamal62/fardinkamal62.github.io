import { cache } from 'react';
import { notFound } from 'next/navigation';

import BlogPage from "./BlogPage";
import { getBlog } from "@/util/content";
import { metaDescription, pageMetadata } from "@/util/site";

export const dynamic = 'force-dynamic';

const loadBlog = cache(getBlog);

export async function generateMetadata(props) {
    const { slug } = await props.params;
    const blog = await loadBlog(slug).catch(() => null);

    if (!blog) return { title: 'Blog post not found' };

    return pageMetadata({
        title: blog.title,
        description: metaDescription(blog.description, blog.oneLiner || `Read ${blog.title} on Fardin Kamal's blog`),
        path: `/blogs/${slug}`,
    });
}

export default async function Page(props) {
    const { slug } = await props.params;
    const blog = await loadBlog(slug);

    if (!blog) notFound();

    return <BlogPage blog={blog}/>;
}
