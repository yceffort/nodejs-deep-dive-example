/**
 * 9.2.2 핸들러 외부 초기화 단계의 시간 측정 훅
 *
 * Lambda Cold Start 진단용 패턴. 핸들러 파일 최상단에서 동적 import와
 * 클라이언트 초기화 사이사이에 performance.now()를 찍어, 어느 단계가
 * 가장 무거운지를 한 줄 JSON 로그로 남긴다.
 *
 * ESM의 정적 import는 모듈 평가 시점에 모두 먼저 hoisting되어 실행되므로,
 * 단계별 비용을 분리해 보려면 동적 import()가 필요하다.
 *
 * 이 파일은 @aws-sdk/client-s3와 mysql2를 측정 대상으로 사용한다. 직접
 * 실행하려면 다음과 같이 의존성을 설치하라.
 *
 *   npm install @aws-sdk/client-s3 mysql2
 *
 * 실행: node 9-2-2-init-trace.js
 */
import { performance } from 'node:perf_hooks'

const t0 = performance.now()
const { S3Client } = await import('@aws-sdk/client-s3')
const t1 = performance.now()

const { createPool } = await import('mysql2/promise')
const t2 = performance.now()

const s3 = new S3Client({})
const pool = createPool({
  host: 'localhost',
  user: 'demo',
  database: 'demo',
})
const t3 = performance.now()

console.log(
  JSON.stringify({
    type: 'init-trace',
    awsSdkLoad: (t1 - t0).toFixed(2),
    mysqlLoad: (t2 - t1).toFixed(2),
    clientInit: (t3 - t2).toFixed(2),
  }),
)

export async function handler() {
  // 실제 Lambda 핸들러에서는 위에서 만든 s3, pool을 재사용한다.
  return { statusCode: 200, body: 'ok' }
}
