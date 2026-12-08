/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    qualities: [75, 80],
  },
  experimental: {
    agentUpgrade: "security",
  },
};

module.exports = nextConfig;
