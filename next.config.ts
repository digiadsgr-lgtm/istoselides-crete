import type { NextConfig } from "next";

// istoselides-crete.gr is a guide. Agency service pages and contact live on www.digiads.gr,
// so the old service URLs here redirect permanently to the matching DIGIADS page.
const nextConfig: NextConfig = {
  async redirects() {
    return [
      { source: "/web-design", destination: "https://www.digiads.gr/kataskevi-istoselidon", permanent: true },
      { source: "/seo", destination: "https://www.digiads.gr/digital-marketing/seo-local-seo", permanent: true },
      { source: "/tourism-marketing", destination: "https://www.digiads.gr/touristiko-marketing", permanent: true },
      { source: "/digital-marketing/:path*", destination: "https://www.digiads.gr/digital-marketing/performance-marketing", permanent: true },
      { source: "/digital-marketing", destination: "https://www.digiads.gr/digital-marketing/performance-marketing", permanent: true },
      { source: "/social-media-management", destination: "https://www.digiads.gr/social-media/tiktok-reels", permanent: true },
      { source: "/drone-video-photography", destination: "https://www.digiads.gr/photo-services/drone-services", permanent: true },
      { source: "/contact", destination: "https://www.digiads.gr/contact", permanent: true },
    ];
  },
};

export default nextConfig;
