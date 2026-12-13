import { createMDX } from 'fumadocs-mdx/next';

// Set by the GitHub Pages workflow (for example "/mifi-m30s-api").
// Empty for local development, so the site runs at "/".
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? '';

/** @type {import('next').NextConfig} */
const config = {
  reactStrictMode: true,
  // Static HTML export, so the site can be hosted on GitHub Pages.
  output: 'export',
  trailingSlash: true,
  basePath,
  images: { unoptimized: true },
  // Do not let Next generate AGENTS.md files in this project.
  agentRules: false,
  experimental: { agentUpgrade: false },
  turbopack: { root: import.meta.dirname },
};

const withMDX = createMDX();

export default withMDX(config);
