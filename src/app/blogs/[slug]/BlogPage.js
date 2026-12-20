import {Container} from '@mui/material';

import ScrollToTop from "@/components/ScrollToTop";
import NavBar from "@/components/Navbar";
import Breadcrumbs from "@/components/Breadcrumbs";
import SiteFooter from "@/components/SiteFooter";

import { renderMarkdown } from '@/util/markdown';
import { getDate } from "@/util/utilities";
import { absoluteUrl, SITE_URL } from '@/util/site';

export default function BlogPage({blog}) {
    const { title, oneLiner, createdAt, content, tags } = blog;
    const slug = String(blog._key ?? '').split(':')[1] ?? '';

    const articleSchema = {
        '@context': 'https://schema.org',
        '@type': 'BlogPosting',
        headline: title,
        description: oneLiner,
        datePublished: createdAt,
        author: { '@type': 'Person', name: 'Fardin Kamal', url: SITE_URL },
        mainEntityOfPage: absoluteUrl(`/blogs/${slug}`),
    };

    const sectionLinks = Array.isArray(blog.navbar) ? blog.navbar : [];
    const navbarPages = [
        {title: 'Home', url: '/'},
        {title: 'Projects', url: '/projects'},
        {title: 'Principles', url: '/principles'},
        ...sectionLinks,
    ];
    const secondaryButton = {title: 'Blogs', url: '/blogs'};

    return (
        <>
            <NavBar pages={navbarPages} secondaryButton={secondaryButton}/>
            <Container maxWidth="xl" className='mt-20 pt-6'>
                <Breadcrumbs items={[
                    {label: 'Home', href: '/'},
                    {label: 'Blogs', href: '/blogs'},
                    {label: title, href: `/blogs/${slug}`},
                ]}/>
                <ScrollToTop/>
                <div className={'mt-10'}>
                    <h1 className={'text-5xl lg:text-7xl font-bold text-center'}>{title}</h1>
                    {oneLiner ? <p className={'text-xl text-center'}>{oneLiner}</p> : null}
                    {createdAt ? getDate(createdAt) : null}

                    {tags?.length > 0 && (
                        <div className="flex flex-wrap gap-2 justify-center mt-6">
                            {tags.map((tag, idx) => (
                                <span key={idx} className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-sm font-medium bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300">
                                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                                        <path fillRule="evenodd" d="M17.707 9.293a1 1 0 010 1.414l-7 7a1 1 0 01-1.414 0l-7-7A.997.997 0 012 10V5a3 3 0 013-3h5c.256 0 .512.098.707.293l7 7zM5 6a1 1 0 100-2 1 1 0 000 2z" clipRule="evenodd" />
                                    </svg>
                                    {tag}
                                </span>
                            ))}
                        </div>
                    )}
                </div>

                {content ? (
                    <div className={'flex justify-center'}>
                        <div className={'mt-16 prose max-w-5xl lg:prose-xl dark:prose-invert'}>
                            <div className={'mb-24'} dangerouslySetInnerHTML={{__html: renderMarkdown(content, title)}}/>
                        </div>
                    </div>
                ) : null}
            </Container>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema).replace(/</g, '\\u003c') }}
            />
            <SiteFooter/>
        </>
    )
}
