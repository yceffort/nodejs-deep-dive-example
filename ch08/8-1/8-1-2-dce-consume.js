/**
 * @file Dead Code Elimination(DCE)이 벤치마크를 망가뜨리는 사례
 *
 * 반환값을 사용하지 않으면 V8이 함수 호출 자체를 제거할 수 있다.
 * consume() 패턴으로 반환값을 "사용"하면 DCE를 방지한다.
 *
 * @example
 * node 8-1-2-dce-consume.js
 */
const ITERATIONS = 1_000_000

function expensiveComputation(n) {
  let result = 0
  for (let i = 0; i < 10; i++) {
    result += Math.sqrt(n * i + 1)
  }
  return result
}

// 워밍업
for (let i = 0; i < 10_000; i++) expensiveComputation(i)

// 측정 1: 반환값을 사용하지 않음 (DCE 가능)
const t1 = performance.now()
for (let i = 0; i < ITERATIONS; i++) {
  expensiveComputation(i)
}
const noConsume = performance.now() - t1

// 측정 2: 반환값을 sink에 누적 (DCE 방지)
let sink = 0
const t2 = performance.now()
for (let i = 0; i < ITERATIONS; i++) {
  sink += expensiveComputation(i)
}
const withConsume = performance.now() - t2

console.log(`반환값 미사용: ${noConsume.toFixed(2)}ms (${(ITERATIONS / noConsume * 1000).toFixed(0)} ops/s)`)
console.log(`반환값 사용:   ${withConsume.toFixed(2)}ms (${(ITERATIONS / withConsume * 1000).toFixed(0)} ops/s)`)
console.log(`차이:         ${(withConsume / noConsume).toFixed(2)}배`)
console.log(`DCE sink:     ${sink}`)
