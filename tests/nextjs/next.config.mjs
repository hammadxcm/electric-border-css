import { fileURLToPath } from 'node:url';
import path from 'node:path';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

/** @type {import('next').NextConfig} */
const nextConfig = {
  // The test app imports ../../../components/nextjs, which lives outside this
  // directory. Turbopack (the default bundler in Next 16) only resolves files
  // under its root, so point the root at the repository.
  turbopack: {
    root: path.join(__dirname, '../..'),
  },
};

export default nextConfig;
