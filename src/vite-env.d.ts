/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_LISA_URL?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
