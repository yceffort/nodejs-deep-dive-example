/**
 * 메모리 누수 vs 정상 메모리 사용 패턴 비교
 *
 * 실행: node examples/part8/8-3/8-3-1-leak-vs-normal.js
 *
 * leak 모드: 배열에 객체를 계속 추가하여 GC가 회수하지 못하는 메모리 누수를 시뮬레이션한다.
 * normal 모드: 매 주기마다 새 배열을 생성하지만, 이전 참조가 사라져 GC가 회수할 수 있다.
 */
import v8 from 'node:v8'

const mode = process.argv[2] || 'leak' // 'leak' or 'normal'
const leaked = []
let cycle = 0

function createObjects() {
  const arr = []
  for (let i = 0; i < 50_000; i++) {
    arr.push({ id: i, payload: `data-${i}` })
  }
  return arr
}

function measure() {
  const mem = process.memoryUsage()
  const heapStats = v8.getHeapStatistics()
  console.log(JSON.stringify({
    cycle: cycle++,
    rss_mb: Math.round(mem.rss / 1024 / 1024),
    heapUsed_mb: Math.round(mem.heapUsed / 1024 / 1024),
    heapTotal_mb: Math.round(mem.heapTotal / 1024 / 1024),
    external_mb: Math.round(mem.external / 1024 / 1024),
    usedHeapPct: Math.round(
      (heapStats.used_heap_size / heapStats.heap_size_limit) * 100
    ),
  }))
}

setInterval(() => {
  const data = createObjects()

  if (mode === 'leak') {
    leaked.push(...data) // 참조가 유지되어 GC가 회수하지 못한다
  }
  // normal 모드에서는 data가 이 블록을 벗어나면 참조가 사라진다

  measure()
}, 500)

console.log(`mode: ${mode}`)
measure()
