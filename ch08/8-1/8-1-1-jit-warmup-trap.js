/**
 * @file JIT 워밍업이 벤치마크에 미치는 영향
 *
 * 같은 함수를 JIT 최적화 없이(--no-opt) vs 최적화 있이 실행하면
 * 성능이 크게 달라진다. 벤치마크에서 워밍업을 생략하면
 * 인터프리터 모드의 느린 수치가 결과에 섞인다.
 *
 * @example
 * node 8-1-1-jit-warmup-trap.js
 * node --no-opt 8-1-1-jit-warmup-trap.js
 */
function processObject(obj) {
  let sum = 0
  for (const key of Object.keys(obj)) {
    sum += obj[key]
  }
  return sum
}

const testObj = Object.fromEntries(
  Array.from({ length: 100 }, (_, i) => [`key${i}`, i])
)

const ITERATIONS = 100_000

// 배치 1: 워밍업 없이 (첫 배치에서 Ignition → Sparkplug → TurboFan 전이가 발생)
const coldStart = performance.now()
let sink = 0
for (let i = 0; i < ITERATIONS; i++) sink += processObject(testObj)
const coldTime = performance.now() - coldStart

// 배치 2: 이미 TurboFan이 최적화를 완료한 상태
const warmStart = performance.now()
for (let i = 0; i < ITERATIONS; i++) sink += processObject(testObj)
const warmTime = performance.now() - warmStart

console.log(`배치 1 (콜드): ${coldTime.toFixed(2)}ms`)
console.log(`배치 2 (핫):   ${warmTime.toFixed(2)}ms`)
console.log(`차이:         ${(coldTime / warmTime).toFixed(2)}배`)
console.log(`DCE sink:     ${sink}`)
