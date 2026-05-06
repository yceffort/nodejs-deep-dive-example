// examples/part8/8-6/8-6-6-auto-inspector.js
import inspector from 'node:inspector'
import { monitorEventLoopDelay } from 'node:perf_hooks'

const histogram = monitorEventLoopDelay({ resolution: 20 })
histogram.enable()

const LATENCY_THRESHOLD_MS = 500

setInterval(() => {
  const p99 = histogram.percentile(99) / 1e6 // 나노초를 밀리초로 변환

  if (p99 > LATENCY_THRESHOLD_MS && !inspector.url()) {
    inspector.open(9230, '127.0.0.1', false)
    console.error(
      `[ALERT] 이벤트 루프 p99=${p99.toFixed(0)}ms: Inspector 활성화: ${inspector.url()}`
    )
    // 운영 팀에 알림 (예: Slack, PagerDuty)
  }

  histogram.reset()
}, 10_000)

console.log('이벤트 루프 지연 모니터링 시작 (임계값:', LATENCY_THRESHOLD_MS, 'ms)')
