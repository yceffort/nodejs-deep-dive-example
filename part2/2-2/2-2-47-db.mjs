/**
 * 예제 2.2.47 싱글톤 패턴으로 DB 연결 공유
 * 실행: node examples/part2/2-2/2-2-47-db.mjs
 */
// examples/part2/2-2/2-2-47-db.mjs
// 2-2-47-db.mjs
console.log('DB 연결 생성')

class Database {
  constructor() {
    this.connection = createConnection()
  }
  query(sql) { /* ... */ }
}

export const db = new Database()
