/**
 * 예제 2.3.48 커넥션 풀 팩토리 함수
 * 실행: node examples/part2/2-3/2-3-48-db-pool.mjs
 */
// db-pool.mjs
export function createPool(options) {
  // 커넥션 풀 생성 로직
  const connections = []

  return {
    async acquire() {
      // 커넥션 획득
    },
    async release(connection) {
      // 커넥션 반환
    },
    async end() {
      // 모든 커넥션 종료
    },
    get activeCount() {
      return connections.filter(c => c.inUse).length
    }
  }
}