/**
 * 프로덕션 메트릭 수집 패턴
 *
 * ELD와 ELU를 주기적으로 수집하여 JSON으로 출력한다.
 * 실제 프로덕션에서는 console.log 대신 메트릭 저장소 전송이나
 * /metrics 엔드포인트 노출로 대체한다.
 *
 * 실행: node examples/part8/8-1/8-1-8-metric-collector.js
 */

import { performance, monitorEventLoopDelay } from 'node:perf_hooks'

const COLLECT_INTERVAL = 10_000

const h = monitorEventLoopDelay({ resolution: 20 })
h.enable()

let prevELU = performance.eventLoopUtilization()

function collect() {
  const curr = performance.eventLoopUtilization()
  const elu = performance.eventLoopUtilization(curr, prevELU)
  prevELU = curr

  const metrics = {
    eld: {
      min: +(h.min / 1e6).toFixed(2),
      max: +(h.max / 1e6).toFixed(2),
      mean: +(h.mean / 1e6).toFixed(2),
      p50: +(h.percentile(50) / 1e6).toFixed(2),
      p99: +(h.percentile(99) / 1e6).toFixed(2),
      count: h.count,
    },
    elu: {
      utilization: +elu.utilization.toFixed(4),
      idle: +elu.idle.toFixed(2),
      active: +elu.active.toFixed(2),
    },
  }

  console.log(JSON.stringify(metrics))

  h.reset()
}

setInterval(collect, COLLECT_INTERVAL)
