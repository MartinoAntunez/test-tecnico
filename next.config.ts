import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Igual que el repositorio de referencia: sin Cache Components, para poder
  // usar `fetch(..., { next: { revalidate } })` y `searchParams` sin Suspense.
  cacheComponents: false,
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "raw.githubusercontent.com",
        pathname: "/PokeAPI/sprites/**",
      },
    ],
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
