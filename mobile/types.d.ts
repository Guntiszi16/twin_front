declare module '*.svg' {
  import React = require('react');
  export const ReactComponent: React.FC<React.SVGProps<SVGSVGElement>>;
  const src: string;
  export default src;
}

declare module '@env' {
  export const IOS_API_URL: string;
  export const ANDROID_API_URL: string;
  export const SENTRY_DSN_URL: string; 
}

declare module 'react-native-config' {
  export interface NativeConfig {
      IOS_API_URL?: string;
      ANDROID_API_URL?: string;
      SENTRY_DSN_URL?: string;     
    }
  
  export const Config: NativeConfig
  export default Config
}