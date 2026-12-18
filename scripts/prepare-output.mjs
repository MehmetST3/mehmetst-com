import { cpSync, readFileSync, writeFileSync } from 'node:fs'
import { createElement } from 'react'
import { renderToString } from 'react-dom/server'
import { createServer } from 'vite'

// Keep Vite's generated robots.txt and never ship partial browser downloads.
cpSync('public', 'dist', {
  recursive: true,
  force: false,
  filter: (path) => !path.endsWith('.crdownload'),
})

// Use the same components and localized links before the browser bundle arrives.
const vite = await createServer({
  server: { middlewareMode: true, hmr: false, watch: null },
  optimizeDeps: { noDiscovery: true },
})
try {
  const { App } = await vite.ssrLoadModule('/src/App.tsx')
  const { canonicalRouteEntries } = await vite.ssrLoadModule('/src/route-manifest.ts')
  const { parseRoute } = await vite.ssrLoadModule('/src/router.ts')
  const rootPath = parseRoute(new URL('http://localhost/')).canonicalPath
  for (const { kind, path: pathname } of canonicalRouteEntries) {
    if (kind !== 'home') continue
    const route = parseRoute(new URL(pathname, 'http://localhost'))
    const initialLocation = { pathname, route, search: '', hash: '', state: null }
    const markup = renderToString(createElement(App, { initialLocation }))
    const file = `dist${pathname}/index.html`
    const shell = readFileSync(file, 'utf8')
    const marker = '<!--home-markup-->'
    const stylesheet = /<link\b(?=[^>]*\brel="stylesheet")[^>]*\bhref="(\/assets\/[\w.-]+\.css)"[^>]*>/g
    const moduleScript = /<script\b(?=[^>]*\btype="module")(?=[^>]*\bsrc=")/
    if (shell.split(marker).length !== 2 || !shell.match(stylesheet) || !moduleScript.test(shell)) {
      throw new Error(`${file}: expected a single home marker, a bundled stylesheet and a module script`)
    }
    const html = shell
      .replace(stylesheet, (_, path) => `<style>${readFileSync(`dist${path}`, 'utf8')}</style>`)
      // Prerendered pages can paint before hydration. Prioritize the hero image and title font on slow links.
      .replace(moduleScript, '<script fetchpriority="low"')
      .replace(marker, () => markup)
    writeFileSync(file, html)
    if (pathname === rootPath) writeFileSync('dist/index.html', html)
  }
} finally {
  await vite.close()
}
