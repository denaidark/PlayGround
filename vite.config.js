import { defineConfig } from 'vite'

export default defineConfig({
  preview: {
    allowedHosts: process.env.PREVIEW_ALLOWED_HOST ? [process.env.PREVIEW_ALLOWED_HOST] : undefined,
  },
})
