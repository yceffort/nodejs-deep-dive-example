/**
 * 예제 8.5.10: tracingChannel() 하위 채널 이름 확인
 *
 * 실행: node examples/part8/8-5/8-5-10-tracing-channel-create.js
 */
import dc from 'node:diagnostics_channel'

const tc = dc.tracingChannel('my.operation')

console.log(tc.start.name)
console.log(tc.end.name)
console.log(tc.asyncStart.name)
console.log(tc.asyncEnd.name)
console.log(tc.error.name)
