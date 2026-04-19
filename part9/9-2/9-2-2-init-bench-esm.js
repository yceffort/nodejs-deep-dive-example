/**
 * 9.2.2.2 검증용 — ESM 정적 import 기반 Cold Start 벤치마크
 *
 * 같은 의존성을 정적 import로 로드하는 ESM 핸들러.
 * CJS 버전(9-2-2-init-bench-cjs.cjs)과 짝을 이뤄 Init Duration 분포를 비교한다.
 *
 * 측정 자체는 init-trace 같은 단계별 분해 없이 Lambda의 REPORT 줄에 찍히는
 * Init Duration만 본다. 정적 import는 hoisting되므로 단계 분해는 의미가 없다.
 */
import { S3Client } from '@aws-sdk/client-s3'
import { createPool } from 'mysql2/promise'

const s3 = new S3Client({})
const pool = createPool({
  host: 'localhost',
  user: 'demo',
  database: 'demo',
})

export async function handler() {
  return { statusCode: 200, body: 'esm-static' }
}
