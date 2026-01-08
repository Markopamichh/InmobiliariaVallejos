/// <reference types="astro/client" />

interface ImportMetaEnv {
  readonly PUBLIC_STRAPI_URL: string;
  readonly PUBLIC_STRAPI_API_TOKEN?: string;
  readonly PUBLIC_WHATSAPP_NUMBER: string;
  readonly PUBLIC_BUSINESS_NAME: string;
  readonly PUBLIC_BUSINESS_EMAIL: string;
  readonly PUBLIC_BUSINESS_ADDRESS: string;
  readonly PUBLIC_SITE_URL: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
