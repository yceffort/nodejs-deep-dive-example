/**
 * 예제 2.3.35 CommonJS 구현에서의 DB 커넥션 풀
 * 실행: node examples/part2/2-3/2-3-35-dist-index.cjs
 */
// dist/index.cjs
const state = require('../state.cjs')

async function getPool() {
  if (!state.dbPool) {
    const { createPool } = require('mysql2/promise')
    state.dbPool = await createPool({
      host: process.env.DB_HOST,
      user: process.env.DB_USER,
      password: process.env.DB_PASSWORD,
      database: process.env.DB_NAME,
      waitForConnections: true,
      connectionLimit: 10
    })
    console.log('DB 풀 생성 완료')
  }
  return state.dbPool
}

async function closePool() {
  if (state.dbPool) {
    await state.dbPool.end()
    state.dbPool = null
    console.log('DB 풀 종료')
  }
}

module.exports = { getPool, closePool }