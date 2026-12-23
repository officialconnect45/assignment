/** @type {import('next').NextConfig} */
const nextConfig = {
  // Every page is known at build time, so we export plain HTML/CSS/JS.
  // The "out" folder can be hosted on any web server (we use nginx).
  output: "export",
  trailingSlash: true,

  // Photos are already saved in three widths inside public/images.
  // The custom loader lets next/image pick the right one for each screen.
  images: {
    loader: "custom",
    loaderFile: "./src/lib/imageLoader.js",
    imageSizes: [480],
    deviceSizes: [960, 1600],
  },

  // Runs Tailwind CSS on our stylesheets.
  turbopack: {
    rules: {
      "*.css": { loaders: ["@tailwindcss/turbopack"], as: "*.css" },
    },
  },
};

export default nextConfig;
