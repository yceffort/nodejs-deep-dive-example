/**
 * request ID를 이용한 로그 추적 예제
 *
 * 여러 요청이 동시에 처리되어도 request ID로 특정 요청의
 * 전체 흐름을 추적할 수 있다.
 *
 * 실행: node examples/part6/6-2/6-2-3-als-request-id.js
 */

import { AsyncLocalStorage } from 'node:async_hooks'

const als = new AsyncLocalStorage()
let requestCounter = 0

function log(message) {
  const requestId = als.getStore()?.requestId ?? 'no-context'
  console.log(`[${requestId}] ${message}`)
}

async function getUser(userId) {
  log(`사용자 조회: ${userId}`)
  await new Promise(resolve => setTimeout(resolve, 10))
  return { id: userId, name: 'Alice' }
}

async function processPayment(user, amount) {
  log(`결제 처리: ${user.name}, ${amount}원`)
  await new Promise(resolve => setTimeout(resolve, 20))
  log('결제 완료')
}

async function handleRequest(path) {
  const requestId = `req-${String(++requestCounter).padStart(3, '0')}`

  return als.run({ requestId }, async () => {
    log(`${path} 요청 수신`)
    const user = await getUser('user-42')
    await processPayment(user, 50000)
    log('응답 전송')
  })
}

// 세 개의 요청이 동시에 들어오는 상황
handleRequest('/api/orders/1')
handleRequest('/api/orders/2')
handleRequest('/api/orders/3')
