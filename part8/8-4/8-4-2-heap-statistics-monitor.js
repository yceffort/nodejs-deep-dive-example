/**
 * v8.getHeapStatistics()로 메모리 누수 징후를 감지하는 모니터
 *
 * 실행: node examples/part8/8-3/8-3-2-heap-statistics-monitor.js
 *
 * 주기적으로 힙 통계를 수집하고, 누수 의심 징후가 발견되면 경고를 출력한다.
 * 감지 기준:
 *   1) used_heap_size가 3회 연속 증가하면 "우상향 추세" 경고
 *   2) number_of_native_contexts가 초기값보다 증가하면 "컨텍스트 누수 의심" 경고
 *   3) number_of_detached_contexts가 0이 아니면 "분리된 컨텍스트" 경고
 */
import v8 from 'node:v8'

const history = []
let initialNativeContexts = null

function checkLeakSignals() {
  const stats = v8.getHeapStatistics()
  const usedMB = Math.round(stats.used_heap_size / 1024 / 1024)
  const limitMB = Math.round(stats.heap_size_limit / 1024 / 1024)

  if (initialNativeContexts === null) {
    initialNativeContexts = stats.number_of_native_contexts
  }

  history.push(usedMB)

  const warnings = []

  // 징후 1: used_heap_size 3회 연속 증가
  if (history.length >= 4) {
    const recent = history.slice(-4)
    const allIncreasing = recent.every(
      (val, i) => i === 0 || val > recent[i - 1]
    )
    if (allIncreasing) {
      warnings.push(
        `heapUsed 연속 증가: ${recent.join(' -> ')}MB`
      )
    }
  }

  // 징후 2: native context 수 증가
  if (stats.number_of_native_contexts > initialNativeContexts) {
    warnings.push(
      `native contexts: ${initialNativeContexts} -> ${stats.number_of_native_contexts}`
    )
  }

  // 징후 3: detached context 존재
  if (stats.number_of_detached_contexts > 0) {
    warnings.push(
      `detached contexts: ${stats.number_of_detached_contexts}`
    )
  }

  console.log(
    `[heap] ${usedMB}MB / ${limitMB}MB` +
      (warnings.length > 0 ? ` | WARNING: ${warnings.join(', ')}` : '')
  )
}

setInterval(checkLeakSignals, 3000)
checkLeakSignals()
