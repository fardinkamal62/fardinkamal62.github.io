import {Container} from '@mui/material';

import Project from "@/app/Project";
import ScrollToTop from "@/components/ScrollToTop";
import NavBar from "@/components/Navbar";
import Breadcrumbs from "@/components/Breadcrumbs";
import SiteFooter from "@/components/SiteFooter";

import { getProjects } from "@/util/content";
import { pageMetadata } from "@/util/site";

export const dynamic = 'force-dynamic';

export const metadata = pageMetadata({
    title: 'Projects',
    description: 'Apps, tools, and experiments built by Fardin Kamal, from mobile apps to backend utilities.',
    path: '/projects',
});

export default async function Projects() {
    let projects = [];
    try {
        projects = await getProjects();
    } catch (error) {
        console.error('[projects]', error);
    }

    return (
        <>
            <NavBar pages={navbarPages}/>
            <Container maxWidth="xl" className='mt-20 pt-6'>
                <Breadcrumbs items={[
                    {label: 'Home', href: '/'},
                    {label: 'Projects', href: '/projects'},
                ]}/>
                <ScrollToTop/>
                <Project projects={projects} viewAllProjects={false} search={true} headingLevel="h1"/>
            </Container>
            <SiteFooter/>
        </>
    )
}

const navbarPages = [
    {title: 'Home', url: '/'},
    {title: 'Blogs', url: '/blogs'},
    {title: 'Principles', url: '/principles'},
];
