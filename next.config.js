/** @type {import('next').NextConfig} */
const nextConfig = {
    images: {
        // Serve every optimized image as WebP when the browser supports it.
        formats: ['image/webp'],
        remotePatterns: [
            {
                protocol: 'https',
                hostname: 'i.ibb.co.com',
                port: '',
                pathname: '/**',
            },
            {
                protocol: 'https',
                hostname: '**.fbcdn.net',
                port: '',
                pathname: '/**',
            },
            {
                protocol: 'https',
                hostname: 'avatars.githubusercontent.com',
                port: '',
                pathname: '/u/**',
            },{
                protocol: 'https',
                hostname: 'i.ibb.co',
                port: '',
                pathname: '/**',
            },{
                protocol: 'https',
                hostname: 'img.icons8.com',
                port: '',
                pathname: '/**',
            },
        ],
    },
}

module.exports = nextConfig
