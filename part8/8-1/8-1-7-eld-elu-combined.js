/**
 * ELD와 ELU 조합 진단
 *
 * 두 지표를 함께 읽어 이벤트 루프 상태를 네 가지로 분류한다.
 * - 시나리오 1 (3초): 단발성 200ms 동기 블로킹 → 높은 ELD, 낮은 ELU
 * - 시나리오 2 (6~8초): 짧지만 빈번한 작업 → 낮은 ELD, 높은 ELU
 * - 시나리오 3 (10~12초): 지속적 동기 블로킹 → 높은 ELD, 높은 ELU
 *
 * ELD 지표로 p99 대신 max를 사용하는 이유:
 * 단발성 블로킹은 전체 샘플의 1% 미만이므로 p99에 잡히지 않는다.
 * max는 측정 기간 중 최악의 단일 이벤트를 반드시 포착한다.
 *
 * 실행: node examples/part8/8-1/8-1-7-eld-elu-combined.js
 */

import { performance, monitorEventLoopDelay } from 'node:perf_hooks'

const h = monitorEventLoopDelay({ resolution: 20 })
h.enable()

let prevELU = performance.eventLoopUtilization()

function diagnose() {
  const curr = performance.eventLoopUtilization()
  const elu = performance.eventLoopUtilization(curr, prevELU)
  prevELU = curr

  const max = h.max / 1e6
  const util = elu.utilization

  const highDelay = max > 50
  const highUtil = util > 0.5

  let status
  if (highDelay && highUtil) status = 'CPU 블로킹 의심'
  else if (highDelay && !highUtil) status = '간헐적 블로킹'
  else if (!highDelay && highUtil) status = '고부하 정상 처리'
  else status = '정상'

  console.log(
    `max: ${max.toFixed(1).padStart(6)}ms` +
    ` | util: ${(util * 100).toFixed(1).padStart(5)}%` +
    ` | ${status}`
  )

  h.reset()
}

setInterval(diagnose, 2000)

// 시나리오 1: 3초 시점 — 단발성 200ms 동기 블로킹
setTimeout(() => {
  const end = Date.now() + 200
  while (Date.now() < end) {}
}, 3000)

// 시나리오 2: 6초~8초 — 짧지만 빈번한 작업 (4ms 작업을 5ms 간격으로)
let ticker
setTimeout(() => {
  ticker = setInterval(() => {
    const end = Date.now() + 4
    while (Date.now() < end) {}
  }, 5)
}, 6000)

setTimeout(() => clearInterval(ticker), 8000)

// 시나리오 3: 10초~12초 — 지속적 동기 블로킹 (300ms 블로킹을 400ms 간격으로)
let heavyBlocker
setTimeout(() => {
  heavyBlocker = setInterval(() => {
    const end = Date.now() + 300
    while (Date.now() < end) {}
  }, 400)
}, 10000)

setTimeout(() => clearInterval(heavyBlocker), 12000)

setTimeout(() => process.exit(0), 16000)
