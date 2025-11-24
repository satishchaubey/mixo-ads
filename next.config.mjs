/** @type {import('next').NextConfig} */
const nextConfig = {
  /* config options here */
  reactCompiler: true,
  images: {
    domains: ["mixo-fe-backend-task.vercel.app"],
  },
  env: {
    PUBLIC_API_BASE_URL: "https://mixo-fe-backend-task.vercel.app",
  },
};

export default nextConfig;
