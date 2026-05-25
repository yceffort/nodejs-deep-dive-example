/**
 * 예제 8.5.1: HTTP 서버 monkey-patching 계측
 *
 * 실행: node examples/part8/8-5/8-5-1-monkey-patch-http.js
 */
import http from 'node:http'

const originalEmit = http.Server.prototype.emit

http.Server.prototype.emit = function wrappedEmit(event, req, res) {
  if (event === 'request') {
    const start = performance.now()
    console.log(`[APM] ${req.method} ${req.url} 요청 시작`)

    const originalEnd = res.end.bind(res)
    res.end = function wrappedEnd(...args) {
      const duration = performance.now() - start
      console.log(`[APM] ${req.method} ${req.url} 완료 (${duration.toFixed(1)}ms)`)
      return originalEnd(...args)
    }
  }
  return originalEmit.apply(this, arguments)
}

const server = http.createServer((req, res) => {
  setTimeout(() => res.end('OK'), 50)
})

server.listen(0, '127.0.0.1', async () => {
  const { port } = server.address()
  await fetch(`http://127.0.0.1:${port}/test`)
  server.close()
})
