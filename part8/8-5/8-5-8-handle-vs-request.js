/**
 * 예제 8.4.8: 핸들과 요청의 before 호출 패턴 차이
 *
 * 실행: node examples/part8/8-4/8-4-8-handle-vs-request.js
 */
import { createHook } from 'node:async_hooks'
import { writeFileSync } from 'node:fs'

function log(message) {
  writeFileSync(1, message + '\n')
}

const beforeCounts = new Map()
const types = new Map()

createHook({
  init(asyncId, type) {
    types.set(asyncId, type)
  },
  before(asyncId) {
    const count = (beforeCounts.get(asyncId) || 0) + 1
    beforeCounts.set(asyncId, count)
  },
}).enable()

let tick = 0
const interval = setInterval(() => {
  tick++
  if (tick >= 3) {
    clearInterval(interval)

    setTimeout(() => {
      log('before 호출 횟수 (Timeout 타입만):')
      for (const [id, count] of beforeCounts) {
        if (types.get(id) === 'Timeout') {
          log(`  asyncId=${id}: ${count}회`)
        }
      }
    }, 100)
  }
}, 50)
