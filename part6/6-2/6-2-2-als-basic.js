/**
 * AsyncLocalStorage run()과 getStore() 기본 사용법
 *
 * 로그 함수가 매개변수 없이 현재 요청의 ID를 출력하는 패턴.
 * 두 요청이 동시에 실행되어도 각각 올바른 requestId를 유지한다.
 *
 * 실행: node examples/part6/6-2/6-2-2-als-basic.js
 */

import { AsyncLocalStorage } from 'node:async_hooks'

const als = new AsyncLocalStorage()

function log(message) {
  const store = als.getStore()
  const prefix = store ? `[${store.requestId}]` : '[no-context]'
  console.log(`${prefix} ${message}`)
}

async function processRequest(requestId) {
  als.run({ requestId }, async () => {
    log('요청 처리 시작')
    await queryDatabase()
    log('요청 처리 완료')
  })
}

async function queryDatabase() {
  log('DB 쿼리 실행')
  await new Promise(resolve => setTimeout(resolve, 50))
  log('DB 쿼리 완료')
}

// 두 요청을 동시에 처리
processRequest('req-001')
processRequest('req-002')
