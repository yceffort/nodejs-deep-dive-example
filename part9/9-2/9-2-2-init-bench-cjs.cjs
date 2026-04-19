/**
 * 9.2.2.2 검증용 — CommonJS require 기반 Cold Start 벤치마크
 *
 * 같은 의존성을 동기 require로 로드하는 CJS 핸들러.
 * ESM 버전(9-2-2-init-bench-esm.js)과 짝을 이뤄 Init Duration 분포를 비교한다.
 *
 * package.json에 "type": "module"이 있으므로 .cjs 확장자로 CJS임을 명시한다.
 */
const { S3Client } = require('@aws-sdk/client-s3')
const mysql = require('mysql2/promise')

const s3 = new S3Client({})
const pool = mysql.createPool({
  host: 'localhost',
  user: 'demo',
  database: 'demo',
})

exports.handler = async function () {
  return { statusCode: 200, body: 'cjs-require' }
}
