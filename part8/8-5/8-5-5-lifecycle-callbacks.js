/**
 * 예제 8.4.5: Timeout 자원의 수명 주기
 *
 * 실행: node examples/part8/8-4/8-4-5-lifecycle-callbacks.js
 */
import { createHook } from 'node:async_hooks'
import { writeFileSync } from 'node:fs'

function log(message) {
  writeFileSync(1, message + '\n')
}

const tracked = new Set()

createHook({
  init(asyncId, type, triggerAsyncId) {
    if (type === 'Timeout') {
      tracked.add(asyncId)
      log(`init    id=${asyncId} type=${type} trigger=${triggerAsyncId}`)
    }
  },
  before(asyncId) {
    if (tracked.has(asyncId)) log(`before  id=${asyncId}`)
  },
  after(asyncId) {
    if (tracked.has(asyncId)) log(`after   id=${asyncId}`)
  },
  destroy(asyncId) {
    if (tracked.has(asyncId)) log(`destroy id=${asyncId}`)
  },
}).enable()

log('--- setTimeout 호출 ---')
setTimeout(() => {
  log('--- 타이머 콜백 실행 ---')
}, 100)
