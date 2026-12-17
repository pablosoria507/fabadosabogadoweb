import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { viteSingleFile } from 'vite-plugin-singlefile'

// SINGLE=1 npm run build -> un único index.html autocontenido (solo para vista previa)
export default defineConfig({ plugins: [react(), ...(process.env.SINGLE ? [viteSingleFile()] : [])] })
