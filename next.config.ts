import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  images: {
    unoptimized: false,
  },
  async redirects() {
    return [
      {
        source: "/eras/engineering-civil-service",
        destination: "/eras/wreca-civil-service",
        permanent: false,
      },
      {
        source: "/eras/house-of-representatives",
        destination: "/eras/deputy-speaker-house-of-representatives",
        permanent: false,
      },
      {
        source: "/eras/constitutional-conference",
        destination: "/eras/national-constitutional-conference",
        permanent: false,
      },
      {
        source: "/eras/first-governorship",
        destination: "/eras/first-tenure-governor-of-kano-state",
        permanent: false,
      },
      {
        source: "/eras/special-adviser-nddc-board",
        destination: "/eras/special-envoy-and-nddc-board",
        permanent: false,
      },
      {
        source: "/eras/second-governorship",
        destination: "/eras/second-tenure-governor-of-kano-state",
        permanent: false,
      },
      {
        source: "/eras/senate",
        destination: "/eras/senator-kano-central-8th-assembly",
        permanent: false,
      },
    ];
  },
};

export default nextConfig;
