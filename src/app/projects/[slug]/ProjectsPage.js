import Image from 'next/image';

import {Container, ImageList, ImageListItem} from '@mui/material';
import {Android, GitHub, Inventory, Link} from '@mui/icons-material';

import ScrollToTop from "@/components/ScrollToTop";
import NavBar from "@/components/Navbar";
import Breadcrumbs from "@/components/Breadcrumbs";
import SiteFooter from "@/components/SiteFooter";

import { renderMarkdown } from '@/util/markdown';
import { getDate } from "@/util/utilities";

export default function ProjectsPage({project}) {
    const { title, oneLiner, icon, images, content, createdAt, footer } = project;
    const slug = String(project._key ?? '').split(':')[1] ?? '';

    const sectionLinks = Array.isArray(project.navbar) ? project.navbar : [];
    const navbarPages = [
        {title: 'Home', url: '/'},
        {title: 'Blogs', url: '/blogs'},
        {title: 'Principles', url: '/principles'},
        ...sectionLinks,
    ];
    const secondaryButton = {title: 'Projects', url: '/projects'};

    return (
        <>
            <NavBar pages={navbarPages} secondaryButton={secondaryButton}/>
            <Container maxWidth="xl" className={'mt-20 pt-6'}>
                <Breadcrumbs items={[
                    {label: 'Home', href: '/'},
                    {label: 'Projects', href: '/projects'},
                    {label: title, href: `/projects/${slug}`},
                ]}/>
                <ScrollToTop/>
                <div className={'mt-10'}>
                    <div className='flex justify-center'>
                        {icon ? (
                            <Image src={icon} alt={`${title} project icon`} width={300} height={300} className={'-mt-8'}/>
                        ) : null}
                    </div>
                    <h1 className={'text-5xl lg:text-7xl font-bold text-center'}>{title}</h1>
                    {oneLiner ? <p className={'text-xl text-center'}>{oneLiner}</p> : null}
                    {createdAt ? getDate(createdAt) : null}
                </div>

                {images?.length ? (
                    <div className={'flex justify-center'}>
                        <ImageList cols={3} className={'mt-16'}>
                            {images.map((image, index) => (
                                <ImageListItem key={index} sx={{width: 300, height: 300}} cols='1' className={'m-5'}>
                                    <Image src={image} alt={`${title} screenshot ${index + 1}`} width={300} height={300}/>
                                </ImageListItem>
                            ))}
                        </ImageList>
                    </div>
                ) : null}

                {content?.length ? (
                    <div className={'flex justify-center'}>
                        <div className={'mt-16 prose max-w-5xl lg:prose-xl dark:prose-invert'}>
                            {content.map((section, index) => (
                                <div id={section.id} key={index}>
                                    <h2 className={'text-4xl font-bold mt-5 my-5'}>{section.title}</h2>
                                    <div dangerouslySetInnerHTML={{__html: renderMarkdown(section.content, `${title} — ${section.title}`)}}/>
                                </div>
                            ))}
                        </div>
                    </div>
                ) : null}

                {footer ? (
                    <footer className={'mb-16'}>
                        <div className={'text-center mt-16'}>
                            <h2 className={'text-3xl font-bold mt-5 my-5'}>{footer.title}</h2>
                            {footer.content?.map((item, index) => (
                                <div key={index} className={'my-3'}>
                                    <a href={item.link} id={item.id} target="_blank" rel="noopener noreferrer" className={'text-xl'}>
                                        {getIcon(item.icon)}
                                        <span className={'text-blue-500 hover:text-blue-800 m-1'}>{item.title}</span>
                                    </a>
                                </div>
                            ))}
                        </div>
                    </footer>
                ) : null}
            </Container>
            <SiteFooter/>
        </>
    )
}

const getIcon = (icon) => {
    switch (icon) {
        case 'android':
            return <Android/>;
        case 'inventory':
            return <Inventory/>;
        case 'github':
            return <GitHub/>;
        case 'link':
            return <Link/>;
        default:
            return null;
    }
};
