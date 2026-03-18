/**
 * V8의 공유 Context로 인한 클로저 메모리 누수
 *
 * 실행: node --expose-gc examples/part8/8-3/8-3-5-closure-shared-context.js
 *
 * 같은 스코프에서 생성된 두 클로저는 V8의 Context 객체를 공유한다.
 * 한 클로저만 유지해도 다른 클로저가 참조하던 변수까지 메모리에 남는다.
 */

function createLeak() {
  const hugeArray = new Array(1_000_000).fill('x') // ~8MB
  const id = Math.random()

  // innerA는 hugeArray를 참조한다
  const innerA = () => hugeArray.length

  // innerB는 id만 참조하지만, innerA와 같은 Context를 공유하므로
  // hugeArray도 Context에 포함된다
  const innerB = () => id

  // innerA는 버린다. innerB만 반환한다.
  return innerB
}

function createNoLeak() {
  const id = Math.random()
  let hugeArray = new Array(1_000_000).fill('x') // ~8MB

  const result = hugeArray.length // 필요한 값만 미리 추출
  hugeArray = null // 참조를 명시적으로 끊는다

  const innerB = () => id

  return innerB
}

// 비교 실행
const closures = []

console.log('--- createLeak() x 10 ---')
gc()
const before = process.memoryUsage().heapUsed
for (let i = 0; i < 10; i++) {
  closures.push(createLeak())
}
gc()
const after = process.memoryUsage().heapUsed
console.log(`heapUsed delta: +${Math.round((after - before) / 1024 / 1024)}MB`)
console.log(`(기대: ~80MB — hugeArray 10개가 모두 유지됨)\n`)

closures.length = 0
gc()

console.log('--- createNoLeak() x 10 ---')
gc()
const before2 = process.memoryUsage().heapUsed
for (let i = 0; i < 10; i++) {
  closures.push(createNoLeak())
}
gc()
const after2 = process.memoryUsage().heapUsed
console.log(`heapUsed delta: +${Math.round((after2 - before2) / 1024 / 1024)}MB`)
console.log('(기대: ~0MB — hugeArray 참조가 null로 끊어짐)')
