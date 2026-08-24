import { UserConfig } from 'vite';
import viteVue from '@vitejs/plugin-vue';
import path from 'path';
import tailwindcss from '@tailwindcss/vite';

const projectRoot = path.resolve(import.meta.dirname, '../');

const baseConfig: UserConfig = {
  base: '/',
  envDir: path.resolve(projectRoot, 'envs'),
  envPrefix: ['VITE_', 'VUE_APP_'],
  resolve: {
    extensions: [
      '.js',
      '.jsx',
      '.ts',
      '.tsx',
      '.cjs',
      '.cjsx',
      '.cts',
      '.ctsx',
      '.mjs',
      '.mjsx',
      '.mts',
      '.mtsx',
      '.vue',
    ],
    alias: {
      '@': projectRoot,
    },
  },
  plugins: [viteVue(), tailwindcss()],
};

export default baseConfig;
