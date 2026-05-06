/**
 * 예제 8.4.3: 훅 없이 Promise의 asyncId 조회
 *
 * 실행: node examples/part8/8-4/8-4-3-promise-without-hooks.js
 */
import { executionAsyncId, triggerAsyncId } from 'node:async_hooks'

Promise.resolve().then(() => {
  console.log(`executionAsyncId: ${executionAsyncId()}`)
  console.log(`triggerAsyncId: ${triggerAsyncId()}`)
})
