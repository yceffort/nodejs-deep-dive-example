/**
 * 스레드 풀 포화가 다른 작업에 미치는 영향을 확인하는 예제
 *
 * 실행: node examples/part1/1-2/1-2-4-threadpool-saturation.js
 */
const crypto = require('node:crypto')
const dns = require('node:dns')
const fs = require('node:fs')

console.log('스레드 풀 포화 테스트\n')
console.log('스레드 풀 크기:', process.env.UV_THREADPOOL_SIZE || '4 (기본값)')
console.log()

const start = Date.now()

// 스레드 풀을 포화시키는 암호화 작업 (8개)
for (let i = 0; i < 8; i++) {
  crypto.pbkdf2('password', 'salt', 100000, 64, 'sha512', () => {
    console.log(`[CRYPTO ${i + 1}] 완료: ${Date.now() - start}ms`)
  })
}

// 스레드 풀 사용 작업들 - 암호화 작업과 경쟁
fs.readFile('/etc/hosts', () => {
  console.log(`[FS] 완료: ${Date.now() - start}ms ← 스레드 풀 대기`)
})

dns.lookup('google.com', () => {
  console.log(`[DNS.lookup] 완료: ${Date.now() - start}ms ← 스레드 풀 대기`)
})

// 커널 비동기 작업들 - 스레드 풀과 무관
dns.resolve4('google.com', () => {
  console.log(`[DNS.resolve4] 완료: ${Date.now() - start}ms ← 커널 비동기, 즉시 처리`)
})

console.log('모든 작업 요청 완료, 결과 대기 중...\n')
