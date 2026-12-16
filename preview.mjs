// Preview the Pages export, including the real 404 response.
import { createServer } from 'node:http'
import { readFile } from 'node:fs/promises'
import { resolve, sep } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = fileURLToPath(new URL('./out/', import.meta.url))
const types = {html:'text/html',css:'text/css',js:'text/javascript',txt:'text/plain',xml:'application/xml',jpg:'image/jpeg',svg:'image/svg+xml',woff2:'font/woff2'}
createServer(async (req, res) => {
  try {
    const path = decodeURIComponent(new URL(req.url, 'http://localhost').pathname)
    const file = resolve(root, '.' + path + (path.endsWith('/') ? 'index.html' : ''))
    if (!file.startsWith(resolve(root) + sep)) throw Error()
    const content = await readFile(file)
    res.setHeader('Content-Type', (types[file.split('.').pop()] || 'application/octet-stream') + '; charset=utf-8')
    res.end(content)
  } catch {
    res.writeHead(404, {'Content-Type':'text/html; charset=utf-8'})
    res.end(await readFile(resolve(root,'404.html')).catch(() => 'Not found'))
  }
}).listen(4173, '127.0.0.1', () => console.log('http://127.0.0.1:4173/'))
