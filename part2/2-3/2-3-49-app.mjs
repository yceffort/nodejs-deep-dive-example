/**
 * 예제 2.3.49 애플리케이션에서 풀 인스턴스 관리
 * 실행: node examples/part2/2-3/2-3-49-app.mjs
 *
 * 주의: 이 파일은 개념을 설명하기 위한 의사코드다. 외부 패키지나 가상 모듈에 의존하므로 node로 직접 실행되지 않는다.
 * @kind PSEUDOCODE
 * @demo DB 풀 인스턴스 관리 시연 (db-pool 의존)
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
  process.exitCode = 0
})
