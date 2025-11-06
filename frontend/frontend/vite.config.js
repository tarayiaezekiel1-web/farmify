import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import crypto from "crypto";
if (!crypto.hash) crypto.hash = crypto.createHash;


// https://vite.dev/config/
export default defineConfig({
  plugins: [
       tailwindcss(),
    react()],
})
