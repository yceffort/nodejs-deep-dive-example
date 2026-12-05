/**
 * 메인/워커 스레드가 스레드 풀을 공유하는지 확인하는 예제
 *
 * 실행: UV_THREADPOOL_SIZE=2 node examples/ch01/1-2/1-2-3-shared-threadpool-main.js
 */
import { Worker } from 'node:worker_threads'
import crypto from 'node:crypto'
import path from 'node:path'

// 스레드 풀 크기를 2로 제한 (이미 시작된 경우 효과 없음)
// 실행 시 UV_THREADPOOL_SIZE=2 node examples/ch01/1-2/1-2-3-shared-threadpool-main.js 로 실행

const ITERATIONS = 4

function heavyTask(label) {
  const start = Date.now()
  // pbkdf2는 스레드 풀을 사용하는 CPU 집약적 작업
  crypto.pbkdf2('password', 'salt', 100000, 64, 'sha512', () => {
    console.log(`${label}: ${Date.now() - start}ms`)
  })
}

console.log('=== 스레드 풀 공유 테스트 ===')
console.log(`UV_THREADPOOL_SIZE: ${process.env.UV_THREADPOOL_SIZE || '4 (기본값)'}`)
console.log('')

// 메인 스레드에서 작업 시작
console.log('[메인] 작업 시작')
for (let i = 1; i <= ITERATIONS; i++) {
  heavyTask(`[메인] 작업 ${i}`)
}

// 워커 스레드 생성
const worker = new Worker(path.join(import.meta.dirname, '1-2-3-shared-threadpool-worker.js'))

worker.on('message', (msg) => {
  console.log(msg)
})

worker.on('exit', () => {
  console.log('')
  console.log('=== 결과 분석 ===')
  console.log('스레드 풀 크기가 2일 때:')
  console.log('- 8개 작업(메인 4 + 워커 4)이 2개 스레드로 처리됨')
  console.log('- 작업들이 순차적으로 완료되는 것을 확인할 수 있음')
  console.log('- 메인과 워커의 작업이 번갈아 완료됨 = 같은 풀 공유!')
})
