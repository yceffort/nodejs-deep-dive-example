/**
 * 예제 8.5.9: bindStore와 runStores로 AsyncLocalStorage 컨텍스트 설정
 *
 * 실행: node examples/part8/8-5/8-5-9-bind-store.js
 */
import dc from 'node:diagnostics_channel'
import { AsyncLocalStorage } from 'node:async_hooks'
import { randomUUID } from 'node:crypto'
import { setTimeout } from 'node:timers/promises'

const traceStore = new AsyncLocalStorage()
const requestStart = dc.channel('app.request.start')

requestStart.bindStore(traceStore, (data) => {
  return { traceId: randomUUID(), url: data.url }
})

dc.subscribe('app.request.start', () => {
  const ctx = traceStore.getStore()
  console.log(`[요청 시작] traceId=${ctx.traceId}, url=${ctx.url}`)
})

async function handleRequest(url) {
  return requestStart.runStores({ url }, async () => {
    const ctx = traceStore.getStore()
    console.log(`[핸들러] traceId=${ctx.traceId}`)

    await setTimeout(10)

    const afterAwait = traceStore.getStore()
    console.log(`[비동기] traceId=${afterAwait.traceId}`)
  })
}

await handleRequest('/a')
await handleRequest('/b')
