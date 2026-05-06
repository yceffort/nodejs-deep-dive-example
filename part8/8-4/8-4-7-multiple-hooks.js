/**
 * 예제 8.4.7: 여러 AsyncHook 인스턴스의 독립적 동작
 *
 * 실행: node examples/part8/8-4/8-4-7-multiple-hooks.js
 */
import { createHook } from 'node:async_hooks'
import { writeFileSync } from 'node:fs'

function log(message) {
  writeFileSync(1, message + '\n')
}

const hook1 = createHook({
  init(asyncId, type) {
    if (type === 'Timeout') log(`  [hook1] init id=${asyncId}`)
  },
})

const hook2 = createHook({
  init(asyncId, type) {
    if (type === 'Timeout') log(`  [hook2] init id=${asyncId}`)
  },
})

log('--- hook1만 활성화 ---')
hook1.enable()
setTimeout(() => {}, 10)

setTimeout(() => {
  log('\n--- hook1 + hook2 모두 활성화 ---')
  hook2.enable()
  setTimeout(() => {}, 10)

  setTimeout(() => {
    log('\n--- hook1 비활성화, hook2만 활성 ---')
    hook1.disable()
    setTimeout(() => {}, 10)

    setTimeout(() => {
      hook2.disable()
    }, 100)
  }, 100)
}, 100)
