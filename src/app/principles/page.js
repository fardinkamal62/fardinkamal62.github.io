import {Container} from '@mui/material';

import NavBar from "@/components/Navbar";
import Breadcrumbs from "@/components/Breadcrumbs";
import SiteFooter from "@/components/SiteFooter";
import PrinciplesPage from "./PrinciplesPage";

import { pageMetadata } from "@/util/site";

export const metadata = pageMetadata({
    title: 'Principles',
    description: 'How Fardin Kamal approaches engineering problems and makes technical decisions.',
    path: '/principles',
});

export default function Principles() {
    return (
        <>
            <NavBar pages={navbarPages}/>
            <Container maxWidth="xl" className='mt-20 pt-6'>
                <Breadcrumbs items={[
                    {label: 'Home', href: '/'},
                    {label: 'Principles', href: '/principles'},
                ]}/>
                <PrinciplesPage />
            </Container>
            <SiteFooter/>
        </>
    );
}

const navbarPages = [
    { title: 'Home', url: '/' },
    { title: 'Projects', url: '/projects' },
    { title: 'Blogs', url: '/blogs' },
    { title: 'How I Think', url: '#how-i-think' },
    { title: 'Evidence', url: '#this-thinking-applied' },
    { title: 'Focus', url: '#where-im-focusing-now' },
    { title: 'Leadership', url: '#leadership-as-systems-thinking' },
    { title: 'Learning', url: '#what-im-still-learning' },
    { title: 'Opportunities', url: '#what-im-looking-for' },
];
