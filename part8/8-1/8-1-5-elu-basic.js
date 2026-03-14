/**
 * eventLoopUtilization 기본 사용법
 *
 * 유휴 상태와 블로킹 후의 idle, active, utilization 값을 비교한다.
 *
 * 실행: node examples/part8/8-1/8-1-5-elu-basic.js
 */

import { performance } from 'node:perf_hooks'

// 2초 대기 후 ELU 확인 — 유휴 상태
setTimeout(() => {
  const elu = performance.eventLoopUtilization()
  console.log('--- 2초 유휴 후 ---')
  console.log(`idle        : ${elu.idle.toFixed(2)}ms`)
  console.log(`active      : ${elu.active.toFixed(2)}ms`)
  console.log(`utilization : ${(elu.utilization * 100).toFixed(2)}%`)

  // 200ms CPU 블로킹
  const end = Date.now() + 200
  while (Date.now() < end) {}

  const after = performance.eventLoopUtilization()
  console.log('\n--- 200ms 블로킹 후 ---')
  console.log(`idle        : ${after.idle.toFixed(2)}ms`)
  console.log(`active      : ${after.active.toFixed(2)}ms`)
  console.log(`utilization : ${(after.utilization * 100).toFixed(2)}%`)

  process.exit(0)
}, 2000)
