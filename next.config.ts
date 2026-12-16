import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Sitio 100 % estático: se genera la carpeta `out/` y vale cualquier hosting.
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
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
