/**
 * 예제 2.3.11 ORM 라이브러리에서의 커넥션 풀 중복
 * 실행: node examples/part2/2-3/2-3-11-connection-pool-duplicate-cjs.cjs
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