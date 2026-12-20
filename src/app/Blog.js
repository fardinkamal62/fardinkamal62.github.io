'use client';

import {useMemo, useState} from "react";

import {Box, Container} from "@mui/material";
import Cards from "@/components/Cards";
import {ArrowOutward} from "@mui/icons-material";
import Link from "next/link";

import Search from "@/components/Search";

export default function Blog({blogs, viewAllBlogs = true, search = false, headingLevel = 'h2'}) {
    const [query, setQuery] = useState('');
    const Heading = headingLevel;

    const content = useMemo(() => {
        if (!query.trim()) return blogs;
        const value = query.toLowerCase();
        return blogs.filter(blog =>
            blog.title?.toLowerCase().includes(value) ||
            blog.technologies?.join(' ').toLowerCase().includes(value) ||
            blog.tags?.join(' ').toLowerCase().includes(value)
        );
    }, [blogs, query]);

    const handleChange = (event) => setQuery(event.target.value);

    return (
        <Container className={'mb-24'} id={'blog'}>
            <Box>
                <div className='flex flex-col items-center justify-center'>
                    <Heading className={'text-4xl font-bold'}>Blogs</Heading>
                </div>

                {search ? <Search pageName={'Blogs'} value={query} handleChange={handleChange}/> : null}

                <div className='mt-10 grid grid-cols-2 gap-6'>
                    {content.length ? (
                        <Cards
                            contents={content}
                            classes={'mx-4 text-black dark:bg-gray-900 dark:text-white mb-3 dark:border-slate-800 dark:border'}
                        />
                    ) : (
                        <p className="col-span-2 text-center text-neutral-600 dark:text-neutral-400">
                            No blogs found.
                        </p>
                    )}
                </div>
                {viewAllBlogs ? <div className={'flex justify-center mt-12'}>
                    <button className={'btn-primary flex items-center gap-2'}>
                        <Link href={'/blogs'}>View All Blogs <ArrowOutward/></Link>
                    </button>
                </div> : null}
            </Box>
        </Container>
    )
}
