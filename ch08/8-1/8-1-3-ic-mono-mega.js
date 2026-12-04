/**
 * @file 인라인 캐시(IC) 상태가 벤치마크에 미치는 영향
 *
 * 같은 함수에 같은 형태의 객체만 넣으면 IC가 Monomorphic을 유지하고,
 * 다양한 형태의 객체를 넣으면 Megamorphic으로 전이되어 느려진다.
 * 벤치마크에서 균일한 입력을 쓰면 Monomorphic의 빠른 수치가 나오지만,
 * 프로덕션에서는 다양한 입력이 들어와 Megamorphic이 되기 쉽다.
 *
 * @example
 * node 8-1-3-ic-mono-mega.js
 */
const ITERATIONS = 1_000_000

function getX(obj) {
  return obj.x
}

// Monomorphic: 항상 같은 hidden class
const monoObjects = Array.from({ length: 1000 }, () => ({ x: 1 }))

// Megamorphic: 서로 다른 hidden class (속성 추가 순서가 다름)
const megaObjects = Array.from({ length: 1000 }, (_, i) => {
  const obj = {}
  obj.x = 1
  obj[`extra_${i % 20}`] = i
  return obj
})

// 워밍업 (monomorphic)
for (const obj of monoObjects) getX(obj)

// 측정 1: Monomorphic
let sink = 0
const t1 = performance.now()
for (let i = 0; i < ITERATIONS; i++) {
  sink += getX(monoObjects[i % monoObjects.length])
}
const monoTime = performance.now() - t1

// IC를 오염시키기 위해 megamorphic 객체로 호출
for (const obj of megaObjects) getX(obj)

// 측정 2: Megamorphic (IC가 이미 오염된 상태)
const t2 = performance.now()
for (let i = 0; i < ITERATIONS; i++) {
  sink += getX(megaObjects[i % megaObjects.length])
}
const megaTime = performance.now() - t2

console.log(`Monomorphic:  ${monoTime.toFixed(2)}ms (${(ITERATIONS / monoTime * 1000).toFixed(0)} ops/s)`)
console.log(`Megamorphic:  ${megaTime.toFixed(2)}ms (${(ITERATIONS / megaTime * 1000).toFixed(0)} ops/s)`)
console.log(`차이:         ${(megaTime / monoTime).toFixed(2)}배 느림`)
console.log(`DCE sink:     ${sink}`)
