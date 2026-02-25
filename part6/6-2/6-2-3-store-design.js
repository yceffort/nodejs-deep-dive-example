/**
 * 6.2.3.5 store 설계 판단 — mutable vs immutable store
 *
 * 실행: node 6-2-3-store-design.js
 */
import { AsyncLocalStorage } from 'node:async_hooks'

const als = new AsyncLocalStorage()

// 방법 1: store 직접 변경 (mutable)
als.run({ requestId: 'req-001' }, async () => {
  const store = als.getStore()
  store.user = { id: 1, name: 'Alice' }  // 값 추가

  await processRequest()
})

async function processRequest() {
  const store = als.getStore()
  console.log(store.requestId, store.user.name)
  // 'req-001' 'Alice' — 변경된 값이 보인다
}

// 방법 2: 중첩 run()으로 새 store 생성 (immutable)
als.run({ requestId: 'req-002' }, async () => {
  const parentStore = als.getStore()

  als.run({ ...parentStore, traceId: 'trace-xyz' }, async () => {
    const childStore = als.getStore()
    console.log(childStore.requestId, childStore.traceId)
    // 'req-002' 'trace-xyz'
  })

  console.log(parentStore.traceId) // undefined — 부모는 영향받지 않는다
})
