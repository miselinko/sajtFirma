import { defineConfig } from 'vite'
import type { Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { brand } from './src/brand'

const escapeHtml = (value: string) => value.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

// Fills %BRAND_*% placeholders in index.html so the brand lives only in src/brand.ts.
export function brandHtml(): Plugin {
  const values: Record<string, string> = { BRAND_NAME: brand.name, BRAND_TAGLINE: brand.tagline, BRAND_LOCATION: brand.location }
  return {
    name: 'brand-html',
    transformIndexHtml: html => html.replace(/%(BRAND_[A-Z]+)%/g, (match, key: string) => key in values ? escapeHtml(values[key]) : match),
  }
}

export default defineConfig({ plugins: [react(), tailwindcss(), brandHtml()] })
