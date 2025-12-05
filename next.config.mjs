/** @type {import('next').NextConfig} */
const nextConfig = {
    reactStrictMode: true,
    images: {
        domains: ['storage.googleapis.com'],
        formats: ['image/avif', 'image/webp'],
    },
    // PWA configuration will be added via next-pwa plugin
    experimental: {
        optimizePackageImports: ['antd', '@ant-design/icons'],
    },
};

export default nextConfig;
