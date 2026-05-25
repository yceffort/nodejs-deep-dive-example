/**
 * monitorEventLoopDelay 기본 사용법
 *
 * 실행: node examples/part8/8-1/8-1-3-monitor-eld-basic.js
 */

import { monitorEventLoopDelay } from 'node:perf_hooks'

const h = monitorEventLoopDelay({ resolution: 20 })
h.enable()

// 2초 후 200ms 블로킹 발생
setTimeout(() => {
  const end = Date.now() + 200
  while (Date.now() < end) {}
}, 2000)

// 4초 후 결과 출력
setTimeout(() => {
  console.log(`samples : ${h.count}`)
  console.log(`min     : ${(h.min / 1e6).toFixed(2)}ms`)
  console.log(`max     : ${(h.max / 1e6).toFixed(2)}ms`)
  console.log(`mean    : ${(h.mean / 1e6).toFixed(2)}ms`)
  console.log(`stddev  : ${(h.stddev / 1e6).toFixed(2)}ms`)
  console.log(`p50     : ${(h.percentile(50) / 1e6).toFixed(2)}ms`)
  console.log(`p99     : ${(h.percentile(99) / 1e6).toFixed(2)}ms`)

  h.disable()
  process.exit(0)
}, 4000)
