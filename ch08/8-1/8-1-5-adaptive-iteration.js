/**
 * @file adaptive iteration이 타이머 해상도 문제를 어떻게 해결하는지 보여준다.
 *
 * 너무 짧은 코드를 1회만 측정하면 타이머 오차가 결과를 지배한다.
 * iteration 수를 자동으로 늘려 최소 측정 시간(minMs)을 넘기면
 * 타이머 해상도 대비 충분한 정밀도를 확보할 수 있다.
 *
 * @example
 * node 8-1-5-adaptive-iteration.js
 */
function tinyFunction() {
  return 1 + 1
}

// 워밍업
let sink = 0
for (let i = 0; i < 10_000; i++) sink += tinyFunction()

// 문제: 1회 측정
const t1 = performance.now()
sink += tinyFunction()
const singleTime = performance.now() - t1

// 문제: 100회 측정
const t2 = performance.now()
for (let i = 0; i < 100; i++) sink += tinyFunction()
const hundredTime = performance.now() - t2

// 문제: 10,000회 측정
const t3 = performance.now()
for (let i = 0; i < 10_000; i++) sink += tinyFunction()
const tenKTime = performance.now() - t3

console.log('=== 고정 iteration의 한계 ===\n')
console.log(`1회:     ${singleTime.toFixed(6)}ms → ${(singleTime * 1e6).toFixed(0)}ns/op`)
console.log(`100회:   ${hundredTime.toFixed(6)}ms → ${(hundredTime / 100 * 1e6).toFixed(0)}ns/op`)
console.log(`10000회: ${tenKTime.toFixed(4)}ms → ${(tenKTime / 10_000 * 1e6).toFixed(1)}ns/op`)

// 해결: adaptive iteration
console.log('\n=== adaptive iteration (minMs=80) ===\n')
const MIN_MS = 80
let iterations = 1

while (true) {
  const start = performance.now()
  for (let i = 0; i < iterations; i++) sink += tinyFunction()
  const elapsed = performance.now() - start

  console.log(`iterations=${iterations.toLocaleString().padStart(12)}, elapsed=${elapsed.toFixed(2).padStart(8)}ms`)

  if (elapsed >= MIN_MS || iterations >= 1_000_000_000) {
    const nsPerOp = (elapsed * 1_000_000) / iterations
    console.log(`\n결과: ${nsPerOp.toFixed(2)}ns/op (${iterations.toLocaleString()}회, ${elapsed.toFixed(1)}ms)`)
    break
  }
  iterations *= 2
}

console.log(`DCE sink: ${sink}`)
