/**
 * dns.resolve4와 dns.lookup 처리 방식 비교 예제
 *
 * 실행: node examples/part1/1-2/1-2-2-dns-comparison.js
 */
const dns = require('node:dns')

const COUNT = 50

console.log('=== dns.resolve4 vs dns.lookup 성능 비교 ===')
console.log(`UV_THREADPOOL_SIZE: ${process.env.UV_THREADPOOL_SIZE || '4 (기본값)'}`)
console.log(`요청 수: ${COUNT}개\n`)

// dns.resolve4 테스트 (커널 비동기)
function testResolve4() {
  return new Promise((resolve) => {
    let completed = 0
    const start = Date.now()

    for (let i = 0; i < COUNT; i++) {
      dns.resolve4('google.com', () => {
        completed++
        if (completed === COUNT) {
          const elapsed = Date.now() - start
          console.log(`dns.resolve4: ${elapsed}ms (커널 비동기, 스레드 풀 사용 안 함)`)
          resolve()
        }
      })
    }
  })
}

// dns.lookup 테스트 (스레드 풀)
function testLookup() {
  return new Promise((resolve) => {
    let completed = 0
    const start = Date.now()

    for (let i = 0; i < COUNT; i++) {
      dns.lookup('google.com', () => {
        completed++
        if (completed === COUNT) {
          const elapsed = Date.now() - start
          console.log(`dns.lookup:   ${elapsed}ms (스레드 풀 사용, 기본 4개 스레드)`)
          resolve()
        }
      })
    }
  })
}

async function main() {
  await testResolve4()
  await testLookup()

  console.log('\n=== 결과 분석 ===')
  console.log('dns.resolve4는 커널 비동기이므로 동시에 모든 요청 처리')
  console.log('dns.lookup은 스레드 풀(4개)을 사용하므로 순차적으로 처리되어 느림')
}

main()
