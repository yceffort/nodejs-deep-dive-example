/**
 * eventLoopUtilization delta 호출 패턴
 *
 * 이전 스냅샷을 인수로 전달하여
 * 각 1초 구간의 이용률만 독립적으로 측정한다.
 *
 * 실행: node examples/part8/8-1/8-1-6-elu-delta.js
 */

import { performance } from 'node:perf_hooks'

let prev = performance.eventLoopUtilization()

setInterval(() => {
  const curr = performance.eventLoopUtilization()
  const delta = performance.eventLoopUtilization(curr, prev)
  prev = curr

  console.log(`utilization: ${(delta.utilization * 100).toFixed(2)}%`)
}, 1000)

// 3초 후 200ms 블로킹
setTimeout(() => {
  const end = Date.now() + 200
  while (Date.now() < end) {}
}, 3000)

setTimeout(() => process.exit(0), 6000)
