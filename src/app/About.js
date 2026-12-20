import {Box, Container} from '@mui/material';
import Link from 'next/link';

import { renderMarkdown } from '@/util/markdown';

export default function About({desc}) {
    return (
        <Container id="about" className={'mb-32'}>
            <Box>
                <div className="flex flex-col items-center justify-center mb-12">
                    <h2 className="text-4xl lg:text-5xl font-bold">About Me</h2>
                    <p className="text-neutral-600 dark:text-neutral-400 mt-2 text-center max-w-2xl">
                        Get to know more about my background and expertise
                    </p>
                </div>
                {desc ? (
                    <div className="card p-8 lg:p-12 mx-auto">
                        <div
                            className="prose prose-lg dark:prose-invert max-w-none
                                prose-headings:text-neutral-900 dark:prose-headings:text-neutral-100
                                prose-p:text-neutral-700 dark:prose-p:text-neutral-300
                                prose-strong:text-neutral-900 dark:prose-strong:text-neutral-100
                                prose-a:text-primary-600 dark:prose-a:text-primary-400
                                prose-a:no-underline hover:prose-a:underline"
                            dangerouslySetInnerHTML={{__html: renderMarkdown(desc, 'About Fardin Kamal')}}
                        />
                        <div className="mt-8 pt-6 border-t border-neutral-200 dark:border-neutral-800">
                            <Link
                                href="/principles"
                                className="inline-flex items-center text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300 transition-colors group"
                            >
                                <span className="font-medium">Read more about how I approach engineering problems</span>
                                <svg
                                    className="ml-2 w-5 h-5 transition-transform group-hover:translate-x-1"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                >
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                                </svg>
                            </Link>
                        </div>
                    </div>
                ) : null}
            </Box>
        </Container>
    );
}
