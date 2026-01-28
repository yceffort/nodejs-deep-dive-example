/**
 * 예제 2.2.47 싱글톤 패턴으로 DB 연결 공유
 * 실행: node examples/part2/2-2/2-2-47-db.mjs
 */
// examples/part2/2-2/2-2-47-order-service.mjs
// 2-2-47-order-service.mjs
import { db } from './2-2-47-db.mjs'
export function getOrder(id) { return db.query(`SELECT * FROM orders WHERE id = ${id}`) }
