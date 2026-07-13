const env = {
  APP_NAME: import.meta.env.VITE_APP_NAME,

  API_URL: import.meta.env.VITE_API_URL,
  API_VERSION: import.meta.env.VITE_APP_VERSION,
  TIMEOUT: Number(import.meta.env.VITE_TIMEOUT),
} as const;

export default env;
