/**
 * 사용자 정보 전파 예제
 *
 * 매개변수 드릴링 없이 비즈니스 로직 어디서든
 * 현재 요청의 사용자 정보에 접근할 수 있다.
 *
 * 실행: node examples/part6/6-2/6-2-3-als-user-context.js
 */

import { AsyncLocalStorage } from 'node:async_hooks'

const requestContext = new AsyncLocalStorage()

function getCurrentUser() {
  return requestContext.getStore()?.user
}

function getCurrentRequestId() {
  return requestContext.getStore()?.requestId
}

// 비즈니스 로직 — user를 매개변수로 받지 않는다
async function getOrder(orderId) {
  const user = getCurrentUser()
  console.log(`[${getCurrentRequestId()}] ${user.name}의 주문 ${orderId} 조회`)
  await new Promise(resolve => setTimeout(resolve, 10))
  return { id: orderId, userId: user.id, amount: 50000 }
}

async function validatePermission(order) {
  const user = getCurrentUser()
  console.log(`[${getCurrentRequestId()}] ${user.name}의 권한 검증`)
  if (order.userId !== user.id) throw new Error('권한 없음')
}

async function processPayment(order) {
  console.log(`[${getCurrentRequestId()}] 결제 처리: ${order.amount}원`)
  await new Promise(resolve => setTimeout(resolve, 20))
}

async function handleOrder(orderId) {
  const order = await getOrder(orderId)
  await validatePermission(order)
  await processPayment(order)
}

// 두 사용자의 요청이 동시에 처리되는 상황
requestContext.run(
  { requestId: 'req-A', user: { id: 1, name: 'Alice' } },
  () => handleOrder('order-100')
)

requestContext.run(
  { requestId: 'req-B', user: { id: 2, name: 'Bob' } },
  () => handleOrder('order-200')
)
