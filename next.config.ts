const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "qqsbawwefobwawjfkjxp.supabase.co",
        port: "",
        pathname: "/storage/v1/object/public/**",
      },
    ],
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
};

export default nextConfig;