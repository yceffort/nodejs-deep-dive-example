/**
 * 메모리 누수가 OOM으로 이어지는 과정을 관찰한다.
 *
 * 실행: node --max-old-space-size=100 --heapsnapshot-near-heap-limit=2 examples/part8/8-3/8-3-3-oom-progression.js
 *
 * --max-old-space-size=100: Old Generation 최대 크기를 100MB로 제한한다.
 * --heapsnapshot-near-heap-limit=2: OOM 직전에 Heap Snapshot을 최대 2개 자동 저장한다.
 *
 * GC thrashing이 시작되면 V8은 힙 한도에 도달하기 전에
 * Mark-Compact를 반복 실행하며, 이 과정에서 이벤트 루프가 사실상 멈춘다.
 */

const leaked = []
let iteration = 0

function leak() {
  for (let i = 0; i < 10_000; i++) {
    leaked.push({ iteration, i, data: new Array(10).fill(iteration) })
  }
  iteration++

  const mem = process.memoryUsage()
  const heapMB = Math.round(mem.heapUsed / 1024 / 1024)
  const rssMB = Math.round(mem.rss / 1024 / 1024)
  console.log(`[iteration ${iteration}] heapUsed: ${heapMB}MB, rss: ${rssMB}MB`)
}

const timer = setInterval(leak, 100)

process.on('exit', (code) => {
  clearInterval(timer)
  console.log(`process exited with code ${code}`)
})
