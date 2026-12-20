import {Container} from '@mui/material';

import Blog from "@/app/Blog";
import ScrollToTop from "@/components/ScrollToTop";
import NavBar from "@/components/Navbar";
import Breadcrumbs from "@/components/Breadcrumbs";
import SiteFooter from "@/components/SiteFooter";

import { getBlogs } from "@/util/content";
import { pageMetadata } from "@/util/site";

export const dynamic = 'force-dynamic';

export const metadata = pageMetadata({
    title: 'Blogs',
    description: 'Long-form notes on software engineering, competitive programming, and the projects Fardin Kamal has built.',
    path: '/blogs',
});

export default async function Blogs() {
    let blogs = [];
    try {
        blogs = await getBlogs();
    } catch (error) {
        console.error('[blogs]', error);
    }

    return (
        <>
            <NavBar pages={navbarPages}/>
            <Container maxWidth="xl" className='mt-20 pt-6'>
                <Breadcrumbs items={[
                    {label: 'Home', href: '/'},
                    {label: 'Blogs', href: '/blogs'},
                ]}/>
                <ScrollToTop/>
                <Blog blogs={blogs} viewAllBlogs={false} search={true} headingLevel="h1"/>
            </Container>
            <SiteFooter/>
        </>
    )
}

const navbarPages = [
    {title: 'Home', url: '/'},
    {title: 'Projects', url: '/projects'},
    {title: 'Principles', url: '/principles'},
];
