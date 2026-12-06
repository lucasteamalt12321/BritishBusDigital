import { copyFileSync, existsSync } from 'node:fs'
import { join } from 'node:path'

const dist = join(process.cwd(), 'dist')
const indexHtml = join(dist, 'index.html')
const notFoundHtml = join(dist, '404.html')

if (!existsSync(indexHtml)) {
  console.error('spa-404: dist/index.html not found, run vite build first')
  process.exit(1)
}

copyFileSync(indexHtml, notFoundHtml)
console.log('spa-404: copied dist/index.html -> dist/404.html')
