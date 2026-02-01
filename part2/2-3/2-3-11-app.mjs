/**
 * 예제 2.3.11 ORM 라이브러리에서의 커넥션 풀 중복
 * 실행: node examples/part2/2-3/2-3-11-app.mjs
 */
// app.mjs
import { getPool } from 'db-pool'

const pool = getPool()
console.log('활성 커넥션 수:', pool.activeConnections)

// ORM 라이브러리 사용
import { ORM } from 'legacy-orm'  // 이 라이브러리는 CommonJS로 작성됨

const orm = new ORM()
await orm.query('SELECT * FROM users')