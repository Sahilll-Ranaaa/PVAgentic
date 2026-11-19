/** @type {import('next').NextConfig} */
const nextConfig = {
  ...(process.env.NODE_ENV === "production"
    ? {
        output: "export",
        trailingSlash: true,
      }
    : {
        skipTrailingSlashRedirect: true,
      }),
  images: {
    unoptimized: true,
  },
  optimizeFonts: false,
};

export default nextConfig;
