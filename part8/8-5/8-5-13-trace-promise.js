/**
 * 예제 8.5.13: tracePromise()로 Promise 반환 함수 추적
 *
 * 실행: node examples/part8/8-5/8-5-13-trace-promise.js
 */
import dc from 'node:diagnostics_channel'
import { setTimeout } from 'node:timers/promises'

const tc = dc.tracingChannel('async.task')

tc.subscribe({
  start(ctx) {
    console.log('1. start:', ctx.taskId)
  },
  end() {
    console.log('2. end (동기 반환, Promise 아직 pending)')
  },
  asyncStart(ctx) {
    console.log('3. asyncStart: result =', ctx.result)
  },
  asyncEnd() {
    console.log('4. asyncEnd')
  },
})

async function doTask(ms) {
  await setTimeout(ms)
  return `완료 (${ms}ms)`
}

const promise = tc.tracePromise(doTask, { taskId: 'A' }, null, 50)
console.log('--- tracePromise 반환됨, Promise pending ---')
const result = await promise
console.log('최종 결과:', result)
