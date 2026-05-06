/**
 * 예제 8.5.14: fetch와 http.get이 발행하는 클라이언트 채널 비교
 *
 * 실행: node examples/part8/8-5/8-5-14-fetch-vs-http.js
 */
import dc from 'node:diagnostics_channel'
import http from 'node:http'

dc.subscribe('http.client.request.start', () => console.log('http.client 발화'))
dc.subscribe('undici:request:create', () => console.log('undici:request 발화'))

const server = http.createServer((req, res) => res.end('OK'))

server.listen(0, '127.0.0.1', async () => {
  const { port } = server.address()

  console.log('--- fetch() ---')
  await fetch(`http://127.0.0.1:${port}/`)

  console.log('--- http.get() ---')
  await new Promise((resolve) => {
    http.get(`http://127.0.0.1:${port}/`, (res) => {
      res.resume()
      res.on('end', resolve)
    })
  })

  server.close()
})
