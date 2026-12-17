import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {defineConfig} from 'vite';

function inlineAdmobConfigPlugin() {
  return {
    name: 'inline-admob-config',
    transformIndexHtml(html: string) {
      const configPath = path.resolve(__dirname, 'public/admob-config.js');
      if (!fs.existsSync(configPath)) return html;
      const code = fs.readFileSync(configPath, 'utf8').replace(/<\/script/gi, '<\\/script');
      return html.replace(
        '<!-- ADMOB_CONFIG_SCRIPT -->',
        `<script>\n${code}\n  </script>`
      );
    },
  };
}

export default defineConfig(() => {
  return {
    plugins: [react(), tailwindcss(), inlineAdmobConfigPlugin()],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
