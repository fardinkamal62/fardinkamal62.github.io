'use client';

import {useMemo, useState} from "react";
import {Box, Container} from "@mui/material";
import Cards from "@/components/Cards";
import {ArrowOutward} from "@mui/icons-material";
import Link from "next/link";

import Search from "@/components/Search";

export default function Project({projects, viewAllProjects = true, search = false, headingLevel = 'h2'}) {
    const [query, setQuery] = useState('');
    const Heading = headingLevel;

    const content = useMemo(() => {
        if (!query.trim()) return projects;
        const value = query.toLowerCase();
        return projects.filter(project =>
            project.title?.toLowerCase().includes(value) ||
            project.technologies?.join(' ').toLowerCase().includes(value)
        );
    }, [projects, query]);

    const handleChange = (event) => setQuery(event.target.value);

    return (
        <Container id="project" className={'mb-24'}>
            <Box>
                <div className="flex flex-col items-center justify-center mb-5">
                    <Heading className="text-4xl lg:text-5xl font-bold">Projects</Heading>
                    <p className="text-neutral-600 dark:text-neutral-400 mt-2 text-center max-w-2xl">
                        Explore my latest work and side projects
                    </p>
                </div>

                {search ? <Search pageName="Projects" value={query} handleChange={handleChange}/> : null}

                <div className="mt-10 grid grid-cols-2 gap-6">
                    {content.length ? (
                        <Cards
                            contents={content}
                            classes="mx-4 text-black dark:bg-gray-900 dark:text-white mb-3 dark:border-slate-800 dark:border"
                        />
                    ) : (
                        <p className="col-span-2 text-center text-neutral-600 dark:text-neutral-400">
                            No projects found.
                        </p>
                    )}
                </div>

                {viewAllProjects ? (
                    <div className="flex justify-center mt-12">
                        <Link href="/projects">
                            <button className="btn-primary flex items-center gap-2">
                                <span>View All Projects</span>
                                <ArrowOutward className="w-5 h-5"/>
                            </button>
                        </Link>
                    </div>
                ) : null}
            </Box>
        </Container>
    )
}
