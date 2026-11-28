import { defineConfig, loadEnv, type Plugin, type PreviewServer, type ViteDevServer } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { projects } from './src/data/projects'
import { metadata, shareImage, structuredData } from './src/utils/seo'
import { githubResponse } from './src/services/github'

const escape = (value: string) => value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;')

function portfolio(origin: string, token?: string): Plugin {
  const routes = Object.fromEntries(projects.map((project) => ['/projetos/' + project.slug, project]))
  const routePaths = ['/', ...Object.keys(routes)]

  function siteFiles(base: string) {
    const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${routePaths.map((path) => `  <url><loc>${escape(new URL(path, base).href)}</loc></url>`).join('\n')}\n</urlset>\n`
    return { '/sitemap.xml': sitemap, '/robots.txt': 'User-agent: *\nAllow: /\nSitemap: ' + new URL('/sitemap.xml', base).href + '\n' }
  }

  function head(path: string) {
    const project = routes[path]
    const missing = path !== '/' && !project
    const meta = metadata(project)
    const title = missing ? 'Página indisponível | Kayque Pimentel' : meta.title
    const url = origin ? new URL(path, origin).href : path
    const image = origin ? new URL(shareImage, origin).href : shareImage
    const properties = { 'og:type': project ? 'article' : 'website', 'og:locale': 'pt_BR', 'og:title': title, 'og:description': meta.description, 'og:url': url, 'og:image': image, 'og:image:width': '1200', 'og:image:height': '630', 'og:image:alt': 'Portfólio de Kayque Pimentel, Desenvolvedor Full Stack Python' }
    const names = { description: meta.description, robots: missing ? 'noindex, follow' : 'index, follow', 'twitter:card': 'summary_large_image', 'twitter:title': title, 'twitter:description': meta.description, 'twitter:image': image, 'portfolio:origin': origin }
    const schema = missing ? '{}' : JSON.stringify(structuredData(origin ? url : undefined, project)).replaceAll('<', '\\u003c')
    return [
      '<title>' + escape(title) + '</title>',
      '<link rel="canonical" href="' + escape(url) + '" />',
      ...Object.entries(properties).map(([name, value]) => `<meta property="${name}" content="${escape(value)}" />`),
      ...Object.entries(names).map(([name, value]) => `<meta name="${name}" content="${escape(value)}" />`),
      '<script id="structured-data" type="application/ld+json">' + schema + '</script>',
    ].join('\n    ')
  }

  function middleware(server: ViteDevServer | PreviewServer) {
    server.middlewares.use((request, response, next) => {
      const path = new URL(request.url ?? '/', 'http://localhost').pathname
      if (path === '/api/github') {
        if (request.method !== 'GET') {
          response.writeHead(405, { Allow: 'GET' }).end()
          return
        }
        void githubResponse(token).then((result) => {
          response.writeHead(result.status, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': result.cache })
          response.end(JSON.stringify(result.body))
        })
        return
      }
      if (path === '/sitemap.xml' || path === '/robots.txt') {
        const base = origin || 'http://' + request.headers.host
        const type = path.endsWith('.xml') ? 'application/xml' : 'text/plain'
        response.writeHead(200, { 'Content-Type': type + '; charset=utf-8' })
        response.end(siteFiles(base)[path])
        return
      }
      next()
    })
  }

  return {
    name: 'portfolio',
    configureServer: middleware,
    configurePreviewServer: middleware,
    transformIndexHtml(html, context) {
      const requestPath = context.originalUrl?.split('?')[0] ?? '/'
      const path = requestPath.replace(/\/$/, '') || '/'
      return html.replace('<!-- PORTFOLIO_META -->', () => '<!-- PORTFOLIO_HEAD_START -->\n    ' + head(path) + '\n    <!-- PORTFOLIO_HEAD_END -->')
    },
    generateBundle: {
      order: 'post',
      handler(_options, bundle) {
        const file = bundle['index.html']
        if (file?.type !== 'asset' || typeof file.source !== 'string') return
        const pattern = /<!-- PORTFOLIO_HEAD_START -->[\s\S]*?<!-- PORTFOLIO_HEAD_END -->/
        for (const path of [...routePaths.slice(1), '/404']) {
          this.emitFile({ type: 'asset', fileName: path.slice(1) + '.html', source: file.source.replace(pattern, () => head(path)) })
        }
        const files = origin ? siteFiles(origin) : { '/robots.txt': 'User-agent: *\nAllow: /\n', '/sitemap.xml': '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"/>\n' }
        for (const [name, source] of Object.entries(files)) this.emitFile({ type: 'asset', fileName: name.slice(1), source })
        file.source = file.source.replace(pattern, () => head('/'))
      },
    },
  }
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  const productionDomain = env.VERCEL_PROJECT_PRODUCTION_URL || env.VITE_VERCEL_PROJECT_PRODUCTION_URL
  const host = env.SITE_URL || (productionDomain ? 'https://' + productionDomain : '')
  const origin = host ? new URL(host).origin : ''
  return { plugins: [react(), tailwindcss(), portfolio(origin, env.GITHUB_TOKEN)] }
})
