/**
 * 예제 8.4.1: 단일 HTTP 요청이 생성하는 비동기 자원 집계
 *
 * 실행: node examples/part8/8-4/8-4-1-count-async-resources.js
 */
import { createHook } from 'node:async_hooks'
import { createServer } from 'node:http'

const resources = []

const hook = createHook({
  init(asyncId, type, triggerAsyncId) {
    resources.push({ asyncId, type, triggerAsyncId })
  },
})

hook.enable()

const server = createServer((req, res) => {
  setTimeout(() => {
    res.writeHead(200, { 'Content-Type': 'application/json' })
    res.end(JSON.stringify({ ok: true }))
  }, 10)
})

server.listen(0, '127.0.0.1', async () => {
  const { port } = server.address()
  resources.length = 0

  const res = await fetch(`http://127.0.0.1:${port}/`)
  await res.json()

  setTimeout(() => {
    hook.disable()
    server.close()

    const typeCounts = {}
    for (const { type } of resources) {
      typeCounts[type] = (typeCounts[type] || 0) + 1
    }

    console.log(`단일 HTTP 요청이 생성한 비동기 자원: ${resources.length}개\n`)
    console.log('타입별 집계:')
    Object.entries(typeCounts)
      .sort((a, b) => b[1] - a[1])
      .forEach(([type, count]) => {
        console.log(`  ${type.padEnd(24)} ${count}`)
      })
  }, 200)
})
