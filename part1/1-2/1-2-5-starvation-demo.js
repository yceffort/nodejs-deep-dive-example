/**
 * 스레드 풀 고갈이 DNS 조회 지연으로 이어지는 상황을 보여주는 예제
 *
 * 실행: node examples/part1/1-2/1-2-5-starvation-demo.js
 */
const https = require('node:https')
const crypto = require('node:crypto')
const dns = require('node:dns')

console.log('스레드 풀 고갈 데모\n')
console.log('스레드 풀 크기:', process.env.UV_THREADPOOL_SIZE || '4 (기본값)')
console.log()

const start = Date.now()

// 스레드 풀을 포화시키는 암호화 작업 (100개!)
console.log('100개의 암호화 작업 시작 (스레드 풀 포화)...')
for (let i = 0; i < 100; i++) {
  crypto.pbkdf2('password', 'salt', 100000, 64, 'sha512', () => {})
}

// HTTP 요청 - DNS 조회(dns.lookup)가 스레드 풀을 사용
// 스레드 풀이 포화되어 있으므로 DNS 조회가 큐에서 대기
console.log('\nHTTP 요청 시작 (DNS 조회 필요)...')
console.time('HTTP 요청')

https.get('https://www.google.com', (res) => {
  res.on('end', () => {
    console.timeEnd('HTTP 요청')
    console.log('→ DNS 조회가 스레드 풀에서 대기하느라 지연됨')
  })
  res.resume()
}).on('error', (err) => {
  console.log('HTTP 요청 에러:', err.message)
})

// 비교: dns.resolve4는 커널 비동기이므로 영향 없음
console.log('DNS resolve4 시작 (커널 비동기)...')
console.time('DNS resolve4')

dns.resolve4('google.com', (err, addresses) => {
  console.timeEnd('DNS resolve4')
  console.log('→ 커널 비동기라 스레드 풀 포화의 영향 없음')
})
