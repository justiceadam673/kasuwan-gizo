// next.config.ts
import type { NextConfig } from "next";
import withSerwistInit from "@serwist/next";

// Initialize Serwist wrapper
const withSerwist = withSerwistInit({
  swSrc: "src/app/sw.ts", // source file for your service worker
  swDest: "public/sw.js", // final build output
  // register: true, // optional, defaults to true
  // reloadOnOnline: true, // optional — refreshes when back online
});

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // add any other Next.js config options here
};

export default withSerwist(nextConfig);
