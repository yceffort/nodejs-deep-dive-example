/**
 * 예제 2.3.34 ESM 구현에서의 DB 커넥션 풀
 * 실행: node examples/part2/2-3/2-3-34-dist-index.mjs
 */
// dist/index.mjs
import state from '../state.cjs'

export async function getPool() {
  if (!state.dbPool) {
    // ESM에서만 가능한 Top-level await 또는 동적 import 활용
    const { createPool } = await import('mysql2/promise')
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

export async function closePool() {
  if (state.dbPool) {
    await state.dbPool.end()
    state.dbPool = null
    console.log('DB 풀 종료')
  }
}