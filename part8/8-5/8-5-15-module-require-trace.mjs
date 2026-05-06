/**
 * 예제 8.5.15: module.require TracingChannel 구독용 preload 파일
 *
 * 실행: node --import ./examples/part8/8-5/8-5-15-module-require-trace.mjs examples/part8/8-5/8-5-15-app.cjs
 */
import dc from 'node:diagnostics_channel'

dc.subscribe('tracing:module.require:start', (ctx) => {
  console.log(`require('${ctx.id}') from ${ctx.parentFilename || '<root>'}`)
})

dc.subscribe('tracing:module.require:end', (ctx) => {
  console.log(`  로드 완료, result type: ${typeof ctx.result}`)
})
