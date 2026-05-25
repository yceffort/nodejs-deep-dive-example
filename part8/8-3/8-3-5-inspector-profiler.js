/**
 * 예제 8.2.5: inspector 모듈을 사용한 프로그래밍 방식 프로파일링
 *
 * node:inspector/promises API로 특정 코드 구간만 프로파일링한다.
 * --cpu-prof 없이 프로파일링의 시작/종료를 직접 제어할 수 있다.
 *
 * 실행: node examples/part8/8-2/8-2-5-inspector-profiler.js
 */

import { Session } from 'node:inspector/promises'
import { writeFileSync } from 'node:fs'

const session = new Session()
session.connect()

await session.post('Profiler.enable')
await session.post('Profiler.setSamplingInterval', { interval: 1000 })
await session.post('Profiler.start')

// 프로파일링 대상 코드
function fibonacci(n) {
  if (n <= 1) return n
  return fibonacci(n - 1) + fibonacci(n - 2)
}
fibonacci(35)

// 프로파일링 종료 및 저장
const { profile } = await session.post('Profiler.stop')
await session.post('Profiler.disable')
session.disconnect()

writeFileSync('./manual-profile.cpuprofile', JSON.stringify(profile))
console.log('프로파일 저장 완료: manual-profile.cpuprofile')
