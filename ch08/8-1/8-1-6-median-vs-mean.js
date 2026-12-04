/**
 * @file 평균(mean)과 중앙값(median)이 다른 결론을 내리는 사례
 *
 * GC나 OS 스케줄링에 의한 스파이크가 평균을 왜곡하지만
 * 중앙값은 영향을 덜 받는다. 벤치마크에서 대표값으로
 * 중앙값을 써야 하는 이유를 보여준다.
 *
 * @example
 * node --expose-gc 8-1-6-median-vs-mean.js
 */
const ITERATIONS = 100_000
const SAMPLES = 30

function hashString(str) {
  let hash = 0
  for (let i = 0; i < str.length; i++) {
    hash = ((hash << 5) - hash + str.charCodeAt(i)) | 0
  }
  return hash
}

const input = 'benchmark-sample-string-for-hashing'

// 워밍업
let sink = 0
for (let i = 0; i < 10_000; i++) sink += hashString(input)

// 샘플링
const durations = []
for (let s = 0; s < SAMPLES; s++) {
  const start = performance.now()
  for (let i = 0; i < ITERATIONS; i++) sink += hashString(input)
  durations.push(performance.now() - start)
}

// 통계 계산
const sorted = [...durations].sort((a, b) => a - b)
const mean = durations.reduce((a, b) => a + b, 0) / durations.length
const median = sorted[Math.floor(sorted.length / 2)]
const p75 = sorted[Math.floor(sorted.length * 0.75)]
const p95 = sorted[Math.floor(sorted.length * 0.95)]
const min = sorted[0]
const max = sorted[sorted.length - 1]
const stddev = Math.sqrt(durations.reduce((sum, d) => sum + (d - mean) ** 2, 0) / durations.length)

console.log(`=== ${SAMPLES}회 샘플링 결과 (${ITERATIONS.toLocaleString()} iterations/sample) ===\n`)
console.log(`  min:    ${min.toFixed(2)}ms`)
console.log(`  median: ${median.toFixed(2)}ms`)
console.log(`  mean:   ${mean.toFixed(2)}ms`)
console.log(`  p75:    ${p75.toFixed(2)}ms`)
console.log(`  p95:    ${p95.toFixed(2)}ms`)
console.log(`  max:    ${max.toFixed(2)}ms`)
console.log(`  stddev: ${stddev.toFixed(2)}ms`)
console.log(`\n  mean vs median 차이: ${((mean / median - 1) * 100).toFixed(1)}%`)

console.log('\n=== 전체 분포 ===\n')
for (let i = 0; i < sorted.length; i++) {
  const bar = '█'.repeat(Math.round(sorted[i] / max * 40))
  const marker = sorted[i] === median ? ' ← median' : sorted[i] >= p95 ? ' ← p95+' : ''
  console.log(`  [${String(i + 1).padStart(2)}] ${sorted[i].toFixed(2).padStart(7)}ms ${bar}${marker}`)
}

console.log(`\nDCE sink: ${sink}`)
