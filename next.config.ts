import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Optimize for animation performance
  experimental: {
    optimizeCss: true,
    scrollRestoration: true,
  },
  
  // Enable source maps in development for better debugging
  productionBrowserSourceMaps: false,
  
  // Optimize images for better performance
  images: {
    formats: ['image/webp', 'image/avif'],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
  },
  
  // Headers for better caching and security
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          {
            key: 'X-Frame-Options',
            value: 'DENY',
          },
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
          {
            key: 'Referrer-Policy',
            value: 'origin-when-cross-origin',
          },
        ],
      },
    ];
  },
  
  // Environment variables
  env: {
    GSAP_DEBUG: process.env.GSAP_DEBUG || 'false',
    ANIMATION_PERFORMANCE_LEVEL: process.env.ANIMATION_PERFORMANCE_LEVEL || 'auto',
  },
  
  // Webpack configuration for GSAP optimization
  webpack: (config, { buildId, dev, isServer, defaultLoaders, nextRuntime, webpack }) => {
    // Optimization for GSAP and animations
    if (!dev) {
      config.optimization.splitChunks = {
        ...config.optimization.splitChunks,
        cacheGroups: {
          ...config.optimization.splitChunks.cacheGroups,
          animations: {
            name: 'animations',
            test: /[\\/](gsap|@gsap|animations)[\\/]/,
            chunks: 'all',
            priority: 30,
            reuseExistingChunk: true,
          },
          chapter: {
            name: 'chapter',
            test: /[\\/](scenes|chapters)[\\/]/,
            chunks: 'all',
            priority: 20,
            reuseExistingChunk: true,
          },
        },
      };
    }
    
    // Add bundle analyzer in analyze mode
    if (process.env.ANALYZE === 'true') {
      const BundleAnalyzerPlugin = require('@next/bundle-analyzer')({
        enabled: true,
      });
      config.plugins.push(new BundleAnalyzerPlugin());
    }
    
    // Optimize for animations
    config.resolve.alias = {
      ...config.resolve.alias,
      // Ensure consistent GSAP imports
      'gsap': require.resolve('gsap'),
    };
    
    return config;
  },
};

export default nextConfig;
