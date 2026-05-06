/**
 * 예제 8.4.12: async_hooks 훅 활성화에 따른 상대 비용 확인
 *
 * 실행: node examples/part8/8-4/8-4-12-hook-overhead-sketch.js
 * 실행 횟수 지정: node examples/part8/8-4/8-4-12-hook-overhead-sketch.js 200000
 */
import { createHook } from 'node:async_hooks'
import { performance } from 'node:perf_hooks'

const iterations = Number(process.argv[2] ?? 100_000)

async function manyPromises() {
  for (let i = 0; i < iterations; i++) {
    await Promise.resolve(i)
  }
}

async function measure(label, setup) {
  const cleanup = setup?.()
  const start = performance.now()
  await manyPromises()
  const elapsed = performance.now() - start
  cleanup?.()
  console.log(`${label}: ${elapsed.toFixed(1)}ms`)
}

await measure('baseline')

await measure('init hook', () => {
  const hook = createHook({ init() {} }).enable()
  return () => hook.disable()
})

await measure('init + destroy hook', () => {
  const hook = createHook({ init() {}, destroy() {} }).enable()
  return () => hook.disable()
})
