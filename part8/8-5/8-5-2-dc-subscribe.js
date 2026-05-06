/**
 * 예제 8.5.2: diagnostics_channel로 HTTP 서버 이벤트 구독
 *
 * 실행: node examples/part8/8-5/8-5-2-dc-subscribe.js
 */
import dc from 'node:diagnostics_channel'
import { createServer } from 'node:http'

const timings = new WeakMap()

dc.subscribe('http.server.request.start', ({ request }) => {
  timings.set(request, performance.now())
  console.log(`[APM] ${request.method} ${request.url} 요청 시작`)
})

dc.subscribe('http.server.response.finish', ({ request }) => {
  const duration = performance.now() - timings.get(request)
  console.log(`[APM] ${request.method} ${request.url} 완료 (${duration.toFixed(1)}ms)`)
})

const server = createServer((req, res) => {
  setTimeout(() => res.end('OK'), 50)
})

server.listen(0, '127.0.0.1', async () => {
  const { port } = server.address()
  await fetch(`http://127.0.0.1:${port}/test`)
  server.close()
})
