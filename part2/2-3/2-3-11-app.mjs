/**
 * 예제 2.3.11 ORM 라이브러리에서의 커넥션 풀 중복
 * 실행: node examples/part2/2-3/2-3-11-app.mjs
 *
 * 주의: 이 파일은 개념을 설명하기 위한 의사코드다. 외부 패키지나 가상 모듈에 의존하므로 node로 직접 실행되지 않는다.
 * @kind PSEUDOCODE
 * @demo ORM 커넥션 풀 중복 시연 (외부 패키지 db-pool, legacy-orm 의존)
 */
// app.mjs
import { getPool } from 'db-pool'

const pool = getPool()
console.log('활성 커넥션 수:', pool.activeConnections)

// ORM 라이브러리 사용
import { ORM } from 'legacy-orm'  // 이 라이브러리는 CommonJS로 작성됨

const orm = new ORM()
await orm.query('SELECT * FROM users')