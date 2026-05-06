/**
 * 예제 8.5.16: HTTP 서버와 fetch 클라이언트 diagnostics_channel 추적
 *
 * 실행: node examples/part8/8-5/8-5-16-http-tracing.js
 */
import dc from 'node:diagnostics_channel'
import { createServer } from 'node:http'

const serverTimings = new WeakMap()

dc.subscribe('http.server.request.start', ({ request }) => {
  serverTimings.set(request, {
    start: performance.now(),
    method: request.method,
    url: request.url,
  })
})

dc.subscribe('http.server.response.finish', ({ request, response }) => {
  const timing = serverTimings.get(request)
  if (!timing) return
  const duration = performance.now() - timing.start
  console.log(`[서버] ${timing.method} ${timing.url}: ${response.statusCode} (${duration.toFixed(1)}ms)`)
})

const fetchTimings = new WeakMap()

dc.subscribe('undici:request:create', ({ request }) => {
  fetchTimings.set(request, {
    start: performance.now(),
    origin: request.origin,
    path: request.path,
  })
})

dc.subscribe('undici:request:headers', ({ request, response }) => {
  const timing = fetchTimings.get(request)
  if (!timing) return
  const duration = performance.now() - timing.start
  console.log(`[클라이언트] ${timing.origin}${timing.path}: ${response.statusCode} (${duration.toFixed(1)}ms)`)
})

dc.subscribe('undici:request:error', ({ request, error }) => {
  const timing = fetchTimings.get(request)
  console.log(`[클라이언트 에러] ${timing?.origin}${timing?.path}: ${error.message}`)
})

const server = createServer((req, res) => {
  if (req.url === '/slow') {
    setTimeout(() => {
      res.writeHead(200)
      res.end('slow response')
    }, 100)
  } else {
    res.writeHead(200)
    res.end('ok')
  }
})

server.listen(0, '127.0.0.1', async () => {
  const { port } = server.address()
  await fetch(`http://127.0.0.1:${port}/fast`)
  await fetch(`http://127.0.0.1:${port}/slow`)
  server.close()
})
