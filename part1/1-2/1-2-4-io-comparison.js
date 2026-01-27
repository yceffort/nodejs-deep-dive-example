/**
 * 커널 비동기와 스레드 풀 작업을 동시에 비교하는 예제
 *
 * 실행: node examples/part1/1-2/1-2-4-io-comparison.js
 */
const https = require('node:https')
const fs = require('node:fs')
const crypto = require('node:crypto')
const dns = require('node:dns')

console.log('I/O 처리 방식 비교\n')
console.log('스레드 풀 크기:', process.env.UV_THREADPOOL_SIZE || '4 (기본값)')
console.log()

const start = Date.now()

// 1. 네트워크 요청 - 커널 비동기 (스레드 풀 사용 안 함)
// 단, DNS 조회는 스레드 풀 사용
https.get('https://www.google.com', (res) => {
  res.on('end', () => {
    console.log(`[HTTPS] 완료: ${Date.now() - start}ms (커널 비동기 + DNS)`)
  })
  res.resume()
}).on('error', (err) => {
  console.log(`[HTTPS] 에러: ${err.message}`)
})

// 2. 파일 읽기 - 스레드 풀 사용
fs.readFile('/etc/hosts', () => {
  console.log(`[FS] 완료: ${Date.now() - start}ms (스레드 풀)`)
})

// 3. 암호화 작업 - 스레드 풀 사용
crypto.pbkdf2('password', 'salt', 100000, 64, 'sha512', () => {
  console.log(`[CRYPTO] 완료: ${Date.now() - start}ms (스레드 풀)`)
})

// 4. DNS resolve - 커널 비동기 (스레드 풀 사용 안 함)
dns.resolve4('google.com', () => {
  console.log(`[DNS.resolve4] 완료: ${Date.now() - start}ms (커널 비동기)`)
})

// 5. DNS lookup - 스레드 풀 사용
dns.lookup('google.com', () => {
  console.log(`[DNS.lookup] 완료: ${Date.now() - start}ms (스레드 풀)`)
})

console.log('모든 작업 요청 완료, 결과 대기 중...\n')
