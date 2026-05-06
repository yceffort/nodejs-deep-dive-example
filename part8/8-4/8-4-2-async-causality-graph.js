/**
 * 예제 8.4.2: executionAsyncId와 triggerAsyncId로 비동기 인과 관계 추적
 *
 * 실행: node examples/part8/8-4/8-4-2-async-causality-graph.js
 */
import { createHook, executionAsyncId, triggerAsyncId } from 'node:async_hooks'
import { writeFileSync } from 'node:fs'

function log(message) {
  writeFileSync(1, message + '\n')
}

const resources = new Map()

createHook({
  init(asyncId, type, triggerAsyncIdValue) {
    resources.set(asyncId, { type, triggerAsyncId: triggerAsyncIdValue })
    log(`  init   id=${asyncId} type=${type} trigger=${triggerAsyncIdValue}`)
  },
  before(asyncId) {
    const info = resources.get(asyncId)
    log(`  before id=${asyncId} (${info?.type})`)
  },
  after(asyncId) {
    const info = resources.get(asyncId)
    log(`  after  id=${asyncId} (${info?.type})`)
  },
}).enable()

log(`[1] bootstrap: executionAsyncId=${executionAsyncId()}`)

setTimeout(() => {
  log(`[2] setTimeout 콜백: executionAsyncId=${executionAsyncId()}, triggerAsyncId=${triggerAsyncId()}`)

  process.nextTick(() => {
    log(`[3] nextTick 콜백: executionAsyncId=${executionAsyncId()}, triggerAsyncId=${triggerAsyncId()}`)

    Promise.resolve().then(() => {
      log(`[4] Promise.then 콜백: executionAsyncId=${executionAsyncId()}, triggerAsyncId=${triggerAsyncId()}`)
    })
  })
}, 100)
