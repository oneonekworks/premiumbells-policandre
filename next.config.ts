import type { NextConfig } from "next";
import { legacyRedirects } from "./lib/redirects";

const nextConfig: NextConfig = {
  // Netlify branch deploys get no publish webhook, so their content refreshes after a minute (sanity/fetch.ts).
  env: {CONTENT_REVALIDATE_SECONDS: process.env.CONTEXT === 'branch-deploy' ? '60' : '3600'},
  async redirects() {
    return legacyRedirects;
  },
};

export default nextConfig;
