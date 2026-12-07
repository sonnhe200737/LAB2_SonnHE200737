import { defineConfig, transformWithOxc } from 'vite';
import react from '@vitejs/plugin-react';

function jsxInJsPlugin() {
  return {
    name: 'jsx-in-js',
    enforce: 'pre',
    async transform(code, id) {
      if (id.includes('/src/') && id.endsWith('.js') && !id.endsWith('.config.js')) {
        return await transformWithOxc(code, id, {
          lang: 'jsx',
          jsx: { runtime: 'automatic' },
        });
      }
      return null;
    },
  };
}

export default defineConfig({
  plugins: [jsxInJsPlugin(), react()],
});