/**
 * 예제 2.3.11 ORM 라이브러리에서의 커넥션 풀 중복
 * 실행: node examples/part2/2-3/2-3-11-connection-pool-duplicate-cjs.cjs
 *
 * 주의: 이 파일은 개념을 설명하기 위한 의사코드다. 외부 패키지나 가상 모듈에 의존하므로 node로 직접 실행되지 않는다.
 * @kind PSEUDOCODE
 * @demo ORM 커넥션 풀 중복 시연 (외부 패키지 db-pool 의존)
 */
// legacy-orm 내부 (CommonJS)
const { getPool } = require('db-pool')

class ORM {
  constructor() {
    this.pool = getPool()
  }

  async query(sql) {
    const connection = await this.pool.acquire()
    // ...
  }
}

module.exports = { ORM }