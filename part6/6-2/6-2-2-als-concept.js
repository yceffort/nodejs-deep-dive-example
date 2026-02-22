/**
 * AsyncLocalStorage 기본 개념 예제
 *
 * 두 개의 요청이 동시에 실행되어도 각각의 run() 내부에서
 * 파생된 비동기 작업은 자신만의 store를 유지한다.
 *
 * 실행: node examples/part6/6-2/6-2-2-als-concept.js
 */

import { AsyncLocalStorage } from 'node:async_hooks'

const als = new AsyncLocalStorage()

// 요청 A의 컨텍스트
als.run({ requestId: 'req-A' }, async () => {
  await someAsyncWork()
  console.log(als.getStore().requestId) // 'req-A'
})

// 요청 B의 컨텍스트 (동시에 실행)
als.run({ requestId: 'req-B' }, async () => {
  await someAsyncWork()
  console.log(als.getStore().requestId) // 'req-B'
})

async function someAsyncWork() {
  await new Promise(resolve => setTimeout(resolve, 100))
  // 매개변수 없이도 현재 요청의 컨텍스트를 알 수 있다
  console.log('현재 요청:', als.getStore().requestId)
}
