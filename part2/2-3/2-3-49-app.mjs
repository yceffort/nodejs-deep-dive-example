/**
 * 예제 2.3.49 애플리케이션에서 풀 인스턴스 관리
 * 실행: node examples/part2/2-3/2-3-49-app.mjs
 */
// app.mjs
import { createPool } from 'db-pool'

// 애플리케이션에서 풀 인스턴스 관리
export const pool = createPool({
  host: process.env.DB_HOST,
  connectionLimit: 10
})

// 종료 시 정리
process.on('SIGTERM', async () => {
  await pool.end()
  process.exit(0)
})