/**
 * 예제 8.4.6: Promise의 수명 주기 추적
 *
 * 실행: node examples/part8/8-4/8-4-6-promise-lifecycle.js
 */
import { createHook } from 'node:async_hooks'
import { writeFileSync } from 'node:fs'

function log(message) {
  writeFileSync(1, message + '\n')
}

const tracked = new Set()

createHook({
  init(asyncId, type, triggerAsyncId) {
    if (type === 'PROMISE') {
      tracked.add(asyncId)
      log(`init           id=${asyncId} trigger=${triggerAsyncId}`)
    }
  },
  before(asyncId) {
    if (tracked.has(asyncId)) log(`before         id=${asyncId}`)
  },
  after(asyncId) {
    if (tracked.has(asyncId)) log(`after          id=${asyncId}`)
  },
  promiseResolve(asyncId) {
    if (tracked.has(asyncId)) log(`promiseResolve id=${asyncId}`)
  },
}).enable()

log('--- new Promise 생성 ---')
new Promise((resolve) => {
  log('--- resolve(42) 호출 ---')
  resolve(42)
}).then((value) => {
  log(`--- .then() 콜백: ${value} ---`)
})
