/**
 * 동시에 많은 dns.lookup()을 호출해 지연 분포를 확인한다.
 *
 * 실행:
 *   node examples/part4/4-4/4-4-2-concurrent-lookup-benchmark.js
 */
import dns from 'node:dns'
import { performance } from 'node:perf_hooks'

const CONCURRENT = 50
const hostname = 'nodejs.org'
const results = []
let completed = 0

for (let i = 0; i < CONCURRENT; i++) {
  const start = performance.now()

  dns.lookup(hostname, (err) => {
    if (err) {
      console.error(`lookup ${i} 에러:`, err.message)
    }

    const elapsed = performance.now() - start
    results.push({ index: i, elapsed })
    completed++

    if (completed === CONCURRENT) {
      results.sort((a, b) => a.elapsed - b.elapsed)
      console.log(`총 ${CONCURRENT}개 dns.lookup() 완료`)
      console.log(`최소: ${results[0].elapsed.toFixed(2)}ms`)
      console.log(`최대: ${results[results.length - 1].elapsed.toFixed(2)}ms`)
      console.log(`중간값: ${results[Math.floor(results.length / 2)].elapsed.toFixed(2)}ms`)
    }
  })
}
