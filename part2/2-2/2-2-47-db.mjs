/**
 * 예제 2.2.47 싱글톤 패턴으로 DB 연결 공유
 * 실행: node examples/part2/2-2/2-2-47-db.mjs
 */
// examples/part2/2-2/2-2-47-db.mjs
// 2-2-47-db.mjs
console.log('DB 연결 생성')

// 실제 DB 드라이버 대신 시뮬레이션용 커넥션 팩토리
function createConnection() {
  return { id: Math.random().toString(36).slice(2), connectedAt: Date.now() }
}

class Database {
  constructor() {
    this.connection = createConnection()
  }
  query(sql) {
    return { rows: [], sql, connectionId: this.connection.id }
  }
}

export const db = new Database()
console.log('connection.id:', db.connection.id)
