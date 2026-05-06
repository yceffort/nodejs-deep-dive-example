/**
 * 예제 8.5.12: traceSync()로 동기 함수 수명 주기 추적
 *
 * 실행: node examples/part8/8-5/8-5-12-trace-sync.js
 */
import dc from 'node:diagnostics_channel'

const tc = dc.tracingChannel('math.divide')

tc.subscribe({
  start(ctx) {
    console.log(`나누기 시작: ${ctx.a} / ${ctx.b}`)
  },
  end(ctx) {
    console.log(`나누기 종료: result=${ctx.result}`)
  },
  error(ctx) {
    console.log(`나누기 에러: ${ctx.error.message}`)
  },
})

function divide(a, b) {
  if (b === 0) throw new Error('0으로 나눌 수 없다')
  return a / b
}

const result = tc.traceSync(divide, { a: 10, b: 3 }, null, 10, 3)
console.log('반환값:', result)
console.log('---')

try {
  tc.traceSync(divide, { a: 10, b: 0 }, null, 10, 0)
} catch (e) {
  console.log('catch:', e.message)
}
