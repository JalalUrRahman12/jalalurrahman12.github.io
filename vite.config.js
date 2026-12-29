import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwind from '@tailwindcss/vite'
import { existsSync, readFileSync } from 'node:fs'

// Include only the explicitly supplied PDF. The rest of assets stays private.
const resume = 'assets/Jalal-Ur-Rahman-Resume.pdf'
const hasResume = existsSync(resume)
export default defineConfig({
  base: './',
  define: { __HAS_RESUME__: JSON.stringify(hasResume) },
  plugins: [
    react(),
    tailwind(),
    {
      name: 'optional-resume',
      configureServer(server) {
        if (hasResume)
          server.middlewares.use('/resume.pdf', (_, res) => {
            res.setHeader('Content-Type', 'application/pdf')
            res.end(readFileSync(resume))
          })
      },
      generateBundle() {
        if (hasResume)
          this.emitFile({ type: 'asset', fileName: 'resume.pdf', source: readFileSync(resume) })
      },
      transformIndexHtml(html) {
        const origin =
          process.env.SITE_URL ||
          (process.env.VERCEL_PROJECT_PRODUCTION_URL &&
            'https://' + process.env.VERCEL_PROJECT_PRODUCTION_URL)
        const url = new URL(origin || 'https://jalalurrahman12.github.io/')
        if (!url.pathname.endsWith('/')) url.pathname += '/'
        const revision = process.env.GITHUB_SHA
        if (/^[a-f0-9]{40}$/.test(revision || '')) {
          html = html.replace('</head>', '<meta name="build-revision" content="' + revision + '" />\n  </head>')
        }
        return html
          .replaceAll('./share.png', new URL('share.png', url).href)
          .replace(
            '</title>',
            '</title>\n    <link rel="canonical" href="' + url.href +
              '" />\n    <meta property="og:url" content="' + url.href + '" />',
          )
      },
    },
  ],
})
