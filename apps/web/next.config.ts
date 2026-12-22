import type { NextConfig } from 'next';
import { resolve } from 'node:path';

const config: NextConfig = {
  allowedDevOrigins: ['172.21.43.177', '192.168.15.15', '127.0.0.1', 'localhost'],
  transpilePackages: ['@handstack/docs-engine'],
  outputFileTracingRoot: resolve(import.meta.dirname, '../..'),
  ...(process.platform === 'win32' ? {} : { output: 'standalone' }),
};

export default config;
