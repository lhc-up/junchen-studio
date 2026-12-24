/// <reference types="vue/ref-macros" />

declare module '*.vue' {
  import type { DefineComponent } from 'vue';
  const component: DefineComponent<{}, {}, any>;
  export default component;
}

interface Window {
  desktop: {
    login(phone: string, password: string): Promise<{ ok?: boolean; message?: string }>;
    openRegistration(): Promise<string>;
    loginStatus(): Promise<{ notice?: string }>;
    [key: string]: any;
  };
  aluErrors?: string[];
}
