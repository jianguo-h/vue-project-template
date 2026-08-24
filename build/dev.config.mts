import baseConfig from './base.config.mts';
import { defineConfig, UserConfig, mergeConfig, ProxyOptions } from 'vite';
import { checker } from 'vite-plugin-checker';
import { loadAllEnvs, NodeEnv } from './helper.mts';

export default defineConfig((config) => {
  const env = loadAllEnvs(
    NodeEnv.DEVELOPMENT,
    config.mode,
    baseConfig.envDir ?? '',
    baseConfig.envPrefix,
  );

  const proxy: Record<string, string | ProxyOptions> = {};
  if (env.VUE_APP_API_BASE && env.VITE_DEV_PROXY_TARGET) {
    proxy[env.VUE_APP_API_BASE] = {
      target: env.VITE_DEV_PROXY_TARGET,
      changeOrigin: true,
    };
  }

  const devConfig: UserConfig = {
    plugins: [
      checker({
        typescript: true,
        overlay: true,
        vueTsc: true,
      }),
    ],
    server: {
      hmr: true,
      open: true,
      host: true,
      port: Number(env.VITE_DEV_SERVER_PORT ?? 5000),
      proxy,
    },
  };

  return mergeConfig(baseConfig, devConfig);
});
