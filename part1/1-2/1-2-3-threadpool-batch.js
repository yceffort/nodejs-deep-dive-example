/**
 * 스레드 풀 배치 처리 동작 확인 예제
 *
 * 실행: node examples/part1/1-2/1-2-3-threadpool-batch.js
 */
const crypto = require('node:crypto')

const NUM_REQUESTS = 8
const start = Date.now()

console.log('스레드 풀 크기:', process.env.UV_THREADPOOL_SIZE || '4 (기본값)')
console.log(`${NUM_REQUESTS}개의 pbkdf2 작업 시작...\n`)

for (let i = 0; i < NUM_REQUESTS; i++) {
  const taskStart = Date.now()

  crypto.pbkdf2('password', 'salt', 100000, 64, 'sha512', () => {
    const elapsed = Date.now() - start
    const taskElapsed = Date.now() - taskStart
    console.log(`작업 ${i + 1} 완료: 전체 ${elapsed}ms, 작업 ${taskElapsed}ms`)
  })
}

console.log('모든 작업 요청 완료, 결과 대기 중...\n')
