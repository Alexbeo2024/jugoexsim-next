
/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    typedRoutes: true
  },
  i18n: {
    locales: ['en', 'sr'],
    defaultLocale: 'en'
  }
};
module.exports = nextConfig;
