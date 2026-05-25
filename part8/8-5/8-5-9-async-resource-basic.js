/**
 * 예제 8.4.9: AsyncResource의 최소 사용 패턴
 *
 * 실행: node examples/part8/8-4/8-4-9-async-resource-basic.js
 */
import { AsyncResource, createHook } from 'node:async_hooks'
import { writeFileSync } from 'node:fs'

function log(message) {
  writeFileSync(1, message + '\n')
}

const tracked = new Set()

createHook({
  init(asyncId, type, triggerAsyncId) {
    if (type === 'BookExampleJob') {
      tracked.add(asyncId)
      log(`init    id=${asyncId} trigger=${triggerAsyncId}`)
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

class Job extends AsyncResource {
  constructor(name) {
    super('BookExampleJob')
    this.name = name
  }

  run(callback) {
    return this.runInAsyncScope(callback, null, this.name)
  }

  close() {
    this.emitDestroy()
  }
}

const job = new Job('compile-report')

job.run((name) => {
  log(`job 실행: ${name}`)
})

job.close()
