import {Container} from '@mui/material';

import Intro from '@/app/Intro';
import About from '@/app/About';
import Experience from "@/app/Experience";
import Project from "@/app/Project";
import Blog from "@/app/Blog";

import ScrollToTop from "@/components/ScrollToTop";
import SiteFooter from "@/components/SiteFooter";
import NavBar from "@/components/Navbar";

import { getHomeContent } from "@/util/content";
import { SITE_URL } from "@/util/site";

export const dynamic = 'force-dynamic';

const title = 'Fardin Kamal | Software Engineer';
const description = 'Portfolio of Fardin Kamal, a software engineer focused on backend systems, with projects, writing, and engineering principles.';

export const metadata = {
    title: { absolute: title },
    description,
    alternates: { canonical: '/' },
    openGraph: {
        title,
        description,
        url: '/',
        siteName: 'Fardin Kamal',
        images: [{ url: '/android-chrome-512x512.png', width: 512, height: 512, alt: 'Fardin Kamal logo' }],
        locale: 'en_US',
        type: 'website',
    },
    twitter: { card: 'summary_large_image', title, description, images: ['/android-chrome-512x512.png'] },
};

const personSchema = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: 'Fardin Kamal',
    url: SITE_URL,
    jobTitle: 'Software Engineer',
    sameAs: [
        'https://www.linkedin.com/in/fardinkamal62/',
        'https://github.com/fardinkamal62',
        'https://codeforces.com/profile/fardinkamal62',
        'https://leetcode.com/u/fardinkamal62',
    ],
};

export default async function Home() {
    const { projects, blogs, tagline, description: aboutDescription, tools, work } = await getHomeContent();

    return (
        <>
            <NavBar pages={navbarPages}/>
            <Container maxWidth="xl" className='mt-20'>
                <ScrollToTop/>
                <Intro tag={tagline}/>
                <hr className={'mb-24'}/>
                <About desc={aboutDescription}/>
                <hr className={'mb-24'}/>
                <Experience toolXp={tools} workXp={work}/>
                <hr className={'mb-24'}/>
                <Project projects={projects}/>
                <hr className={'mb-24'}/>
                <Blog blogs={blogs}/>
            </Container>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema).replace(/</g, '\\u003c') }}
            />
            <SiteFooter/>
        </>
    )
}

const navbarPages = [
    {title: 'About', url: '#about'},
    {title: 'Experience', url: '#experience'},
    {title: 'Project', url: '#project'},
    {title: 'Blog', url: '#blog'},
    {title: 'Principles', url: '/principles'}
];
