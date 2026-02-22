/**
 * 트랜잭션 범위 관리 예제
 *
 * AsyncLocalStorage로 트랜잭션 객체를 전파하여
 * 매개변수 드릴링 없이 모든 쿼리가 같은 트랜잭션을 공유한다.
 *
 * 실행: node examples/part6/6-2/6-2-3-als-transaction.js
 */

import { AsyncLocalStorage } from 'node:async_hooks'

const txContext = new AsyncLocalStorage()

// 간단한 트랜잭션 모의 객체
let txCounter = 0
function createTransaction() {
  const id = ++txCounter
  return {
    id,
    queries: [],
    query(sql) {
      this.queries.push(sql)
      console.log(`  [TX-${id}] ${sql}`)
    },
    commit() { console.log(`  [TX-${id}] COMMIT (${this.queries.length}개 쿼리)`) },
    rollback() { console.log(`  [TX-${id}] ROLLBACK`) }
  }
}

// 트랜잭션 래퍼
async function withTransaction(callback) {
  const tx = createTransaction()
  try {
    const result = await txContext.run(tx, callback)
    tx.commit()
    return result
  } catch (err) {
    tx.rollback()
    throw err
  }
}

// 쿼리 실행 — 현재 트랜잭션을 자동으로 사용
function query(sql) {
  const tx = txContext.getStore()
  if (!tx) throw new Error('트랜잭션 밖에서 호출됨')
  tx.query(sql)
}

// 비즈니스 로직 — 트랜잭션 객체를 매개변수로 받지 않는다
async function createOrder(userId, productId) {
  query(`INSERT INTO orders (user_id, product_id) VALUES (${userId}, '${productId}')`)
  await updateInventory(productId)
  await createPaymentRecord(userId, 50000)
}

async function updateInventory(productId) {
  await new Promise(resolve => setTimeout(resolve, 5))
  query(`UPDATE products SET stock = stock - 1 WHERE id = '${productId}'`)
}

async function createPaymentRecord(userId, amount) {
  await new Promise(resolve => setTimeout(resolve, 5))
  query(`INSERT INTO payments (user_id, amount) VALUES (${userId}, ${amount})`)
}

// 두 주문이 동시에 처리 — 각각 독립된 트랜잭션
console.log('주문 A 시작')
withTransaction(() => createOrder(1, 'prod-A'))

console.log('주문 B 시작')
withTransaction(() => createOrder(2, 'prod-B'))
