/**
 * @description HTTP 서버에서 AsyncLocalStorage로 요청별 컨텍스트를 설정하는 미들웨어 패턴
 * @execution node 6-2-4-http-als-middleware.js
 *            curl http://localhost:3000/api/users/42
 */
import { AsyncLocalStorage } from 'node:async_hooks'
import { createServer } from 'node:http'
import { randomUUID } from 'node:crypto'

const als = new AsyncLocalStorage()

function getRequestContext() {
  return als.getStore()
}

function log(message) {
  const ctx = getRequestContext()
  const elapsed = Date.now() - ctx.startTime
  console.log(`[${ctx.requestId}] +${elapsed}ms ${message}`)
}

async function findUser(id) {
  log(`사용자 조회: ${id}`)
  await new Promise(resolve => setTimeout(resolve, 50))
  return { id, name: 'Alice' }
}

const server = createServer((req, res) => {
  const store = {
    requestId: req.headers['x-request-id'] || randomUUID(),
    method: req.method,
    url: req.url,
    startTime: Date.now()
  }

  als.run(store, async () => {
    log(`${store.method} ${store.url} 요청 수신`)
    const user = await findUser('user-42')
    log('응답 전송')
    res.writeHead(200, { 'Content-Type': 'application/json' })
    res.end(JSON.stringify(user))
  })
})

server.listen(3000, () => console.log('서버 시작: http://localhost:3000'))
