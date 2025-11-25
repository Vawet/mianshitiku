/** @type {import('next').NextConfig} */
const nextConfig = {
    output: "standalone",
    typescript: {
        // !! WARN !!
        // Dangerously allow production builds to successfully complete even if
        // your project has type errors.
        // !! WARN !!
        ignoreBuildErrors: true,
    },
    // 优化构建配置
    experimental: {
        optimizeCss: true,
        optimizePackageImports: ['antd', '@ant-design/pro-components', 'echarts']
    },
    // 压缩配置
    compress: true,
    // 启用 SWC 压缩
    swcMinify: true,
    // 图片优化
    images: {
        formats: ['image/webp', 'image/avif'],
    },
    // 编译优化
    compiler: {
        removeConsole: process.env.NODE_ENV === 'production',
    },
};

export default nextConfig;
