import { cache } from 'react';
import { notFound } from 'next/navigation';

import ProjectsPage from "./ProjectsPage";
import { getProject } from "@/util/content";
import { metaDescription, pageMetadata } from "@/util/site";

export const dynamic = 'force-dynamic';

const loadProject = cache(getProject);

export async function generateMetadata(props) {
    const { slug } = await props.params;
    const project = await loadProject(slug).catch(() => null);

    if (!project) return { title: 'Project not found' };

    return pageMetadata({
        title: project.title,
        description: metaDescription(project.description, project.oneLiner || `Read about ${project.title} by Fardin Kamal`),
        path: `/projects/${slug}`,
    });
}

export default async function Page(props) {
    const { slug } = await props.params;
    const project = await loadProject(slug);

    if (!project) notFound();

    return <ProjectsPage project={project}/>;
}
