import { defineConfig, loadEnv } from 'vite';

export default defineConfig(({ mode }) => {
  // Load env file based on `mode` in the current working directory.
  // Set the third parameter to '' to load all env variables regardless of the VITE_ prefix.
  const env = loadEnv(mode, process.cwd(), '')
  
  return {
    // Vite configuration options
    server: {
      port: parseInt(env.VITE_PORT) || 3000
    },
    define: {
      __APP_ENV__: JSON.stringify(env.APP_ENV),
    },
  }
})
