/**
 * 예제 8.4.4: domain 모듈의 기본 사용법
 *
 * 실행: node examples/part8/8-4/8-4-4-domain-example.js
 */
import domain from 'node:domain'

const d = domain.create()

d.on('error', (err) => {
  console.error(`도메인이 에러를 포착: ${err.message}`)
})

d.run(() => {
  setTimeout(() => {
    throw new Error('비동기 에러 발생')
  }, 100)
})
