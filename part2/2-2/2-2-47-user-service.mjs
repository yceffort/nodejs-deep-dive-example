/**
 * 예제 2.2.47 싱글톤 패턴으로 DB 연결 공유
 * 실행: node examples/part2/2-2/2-2-47-db.mjs
 */
// examples/part2/2-2/2-2-47-user-service.mjs
// 2-2-47-user-service.mjs
import { db } from './2-2-47-db.mjs'
export function getUser(id) { return db.query(`SELECT * FROM users WHERE id = ${id}`) }
