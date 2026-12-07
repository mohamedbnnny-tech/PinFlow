import fs from 'node:fs';
import path from 'node:path';
import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import { fileURLToPath, URL } from 'node:url';

const pkg = JSON.parse(fs.readFileSync(path.resolve(process.cwd(), 'package.json'), 'utf8'));
const BUILD_STAMP = new Date().toISOString().slice(0, 10).replace(/-/g, '');
const BUILD_VERSION = `v${pkg.version === '0.0.0' ? '2.0.0' : pkg.version}-${BUILD_STAMP}`;

function bumpServiceWorkerCachePlugin(): Plugin {
  return {
    name: 'pinflow-sw-version-bump',
    writeBundle(options) {
      const outDir = options.dir || path.resolve(process.cwd(), 'dist');
      const swDist = path.join(outDir, 'sw.js');
      if (fs.existsSync(swDist)) {
        const content = fs.readFileSync(swDist, 'utf8');
        const updated = content.replace(
          /const CACHE_VERSION = '[^']+';/,
          `const CACHE_VERSION = 'pinflow-${BUILD_VERSION}';`
        );
        fs.writeFileSync(swDist, updated, 'utf8');
      }
    },
  };
}

export default defineConfig({
  plugins: [react(), bumpServiceWorkerCachePlugin()],
  define: {
    __BUILD_VERSION__: JSON.stringify(BUILD_VERSION),
  },
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  optimizeDeps: {
    exclude: ['lucide-react'],
  },
  server: {
    host: '0.0.0.0',
    port: 3000,
    allowedHosts: true,
    headers: {
      'Cache-Control': 'no-cache',
    },
  },
});
