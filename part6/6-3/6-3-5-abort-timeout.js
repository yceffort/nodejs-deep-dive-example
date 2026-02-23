/**
 * 예제 6.23: AbortController를 이용한 프로세스 타임아웃
 *
 * AbortSignal로 장시간 실행 프로세스에 타임아웃을 설정한다.
 * 1초 후 자동으로 프로세스를 종료한다.
 *
 * 실행: node 6-3-5-abort-timeout.js
 */
import { spawn } from 'node:child_process'

// 1초 타임아웃 — AbortSignal.timeout()으로도 가능
const controller = new AbortController()
setTimeout(() => controller.abort(), 1000)

const child = spawn('sleep', ['30'], { signal: controller.signal })

child.on('error', (err) => {
  console.log(`에러 유형: ${err.name}`)  // AbortError
  console.log(`에러 코드: ${err.code}`)  // ABORT_ERR
})

child.on('close', (code, signal) => {
  console.log(`종료 — code: ${code}, signal: ${signal}`)
})

console.log('1초 후 프로세스를 종료합니다...')
