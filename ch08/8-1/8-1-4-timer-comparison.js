/**
 * @file Date.now(), performance.now(), process.hrtime.bigint() 세 API의
 * 해상도와 측정 오버헤드를 비교한다.
 *
 * @example
 * node 8-1-4-timer-comparison.js
 */

// 1. 해상도 비교: 연속 호출 시 값의 변화를 관찰
console.log('=== 해상도 비교 (연속 5회 호출) ===\n')

console.log('Date.now() [ms 정수]:')
for (let i = 0; i < 5; i++) console.log(`  ${Date.now()}`)

console.log('\nperformance.now() [ms 소수]:')
for (let i = 0; i < 5; i++) console.log(`  ${performance.now()}`)

console.log('\nprocess.hrtime.bigint() [ns 정수]:')
for (let i = 0; i < 5; i++) console.log(`  ${process.hrtime.bigint()}`)

// 2. 측정 오버헤드: 각 API를 100만 번 호출하는 데 걸리는 시간
console.log('\n=== 측정 오버헤드 (1,000,000회 호출) ===\n')

const CALLS = 1_000_000
let sink = 0

// 워밍업
for (let i = 0; i < 10_000; i++) {
  sink += Date.now()
  sink += performance.now()
  sink += Number(process.hrtime.bigint())
}

const t1 = process.hrtime.bigint()
for (let i = 0; i < CALLS; i++) sink += Date.now()
const dateNs = Number(process.hrtime.bigint() - t1)

const t2 = process.hrtime.bigint()
for (let i = 0; i < CALLS; i++) sink += performance.now()
const perfNs = Number(process.hrtime.bigint() - t2)

const t3 = process.hrtime.bigint()
for (let i = 0; i < CALLS; i++) sink += Number(process.hrtime.bigint())
const hrtimeNs = Number(process.hrtime.bigint() - t3)

console.log(`Date.now():              ${(dateNs / 1e6).toFixed(2)}ms (${(dateNs / CALLS).toFixed(0)}ns/call)`)
console.log(`performance.now():       ${(perfNs / 1e6).toFixed(2)}ms (${(perfNs / CALLS).toFixed(0)}ns/call)`)
console.log(`process.hrtime.bigint(): ${(hrtimeNs / 1e6).toFixed(2)}ms (${(hrtimeNs / CALLS).toFixed(0)}ns/call)`)

console.log(`\nDCE sink: ${sink}`)
