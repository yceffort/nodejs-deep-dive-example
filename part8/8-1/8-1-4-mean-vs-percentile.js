/**
 * mean vs percentile 비교: 간헐적 블로킹에서의 차이
 *
 * 5초 동안 500ms 간격으로 50ms 블로킹을 발생시킨다.
 * mean은 대부분의 정상 샘플에 묻혀 낮게 나오지만,
 * p99는 블로킹을 포착한다.
 *
 * 실행: node examples/part8/8-1/8-1-4-mean-vs-percentile.js
 */

import { monitorEventLoopDelay } from 'node:perf_hooks'

const h = monitorEventLoopDelay({ resolution: 20 })
h.enable()

// 500ms 간격으로 50ms 블로킹 발생
const blocker = setInterval(() => {
  const end = Date.now() + 50
  while (Date.now() < end) {}
}, 500)

setTimeout(() => {
  clearInterval(blocker)

  setTimeout(() => {
    const mean = h.mean / 1e6
    const p50 = h.percentile(50) / 1e6
    const p99 = h.percentile(99) / 1e6
    const max = h.max / 1e6

    console.log(`samples : ${h.count}`)
    console.log(`mean    : ${mean.toFixed(2)}ms`)
    console.log(`p50     : ${p50.toFixed(2)}ms`)
    console.log(`p99     : ${p99.toFixed(2)}ms`)
    console.log(`max     : ${max.toFixed(2)}ms`)
    console.log()
    console.log(`mean과 p99의 차이: ${(p99 - mean).toFixed(2)}ms`)
    console.log(`mean만 보면 정상으로 보이지만, p99는 블로킹을 포착한다.`)

    h.disable()
    process.exit(0)
  }, 500)
}, 5000)
