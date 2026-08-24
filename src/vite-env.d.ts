/// <reference types="vite/client" />

interface ImportMetaEnv {
  // used in the Vite configuration file
  readonly VITE_DEV_SERVER_PORT?: string;
  readonly VITE_DEV_PROXY_TARGET?: string;

  // it is used in the source code of the src directory
  readonly VUE_APP_API_BASE?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}

declare module '*.vue' {
  import { DefineComponent } from 'vue';
  const component: DefineComponent;
  export default component;
}
