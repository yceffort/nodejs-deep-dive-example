/**
 * 이벤트 루프 지연 모니터링 예제
 *
 * 실행: node examples/part1/1-2/1-2-5-event-loop-monitor.js
 */
const { monitorEventLoopDelay } = require('node:perf_hooks')

const histogram = monitorEventLoopDelay({ resolution: 10 })
histogram.enable()

setInterval(() => {
  console.log(`평균: ${(histogram.mean / 1e6).toFixed(2)}ms, ` +
              `최대: ${(histogram.max / 1e6).toFixed(2)}ms, ` +
              `p99: ${(histogram.percentile(99) / 1e6).toFixed(2)}ms`)
  histogram.reset()
}, 2000)
