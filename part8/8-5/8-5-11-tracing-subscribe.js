/**
 * 예제 8.5.11: TracingChannel.subscribe() 사용
 *
 * 실행: node examples/part8/8-5/8-5-11-tracing-subscribe.js
 */
import dc from 'node:diagnostics_channel'

const tc = dc.tracingChannel('my.operation')

tc.subscribe({
  start(ctx) {
    console.log('시작:', ctx)
  },
  end(ctx) {
    console.log('종료:', ctx)
  },
  error(ctx) {
    console.log('에러:', ctx.error?.message)
  },
})

tc.traceSync(() => 'ok', { id: 1 })
