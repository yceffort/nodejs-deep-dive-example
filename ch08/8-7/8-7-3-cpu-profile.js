// examples/ch08/8-7/8-7-3-cpu-profile.js
import { Session } from 'node:inspector/promises'
import { writeFileSync } from 'node:fs'

async function collectCpuProfile(durationMs) {
  const session = new Session()
  session.connect()

  await session.post('Profiler.enable')
  await session.post('Profiler.start')

  // 지정된 시간 동안 프로파일링
  await new Promise((r) => setTimeout(r, durationMs))

  const { profile } = await session.post('Profiler.stop')
  await session.post('Profiler.disable')
  session.disconnect()

  return profile
}

// CPU 집약적 작업 시뮬레이션
function fibonacci(n) {
  if (n <= 1) return n
  return fibonacci(n - 1) + fibonacci(n - 2)
}

// 프로파일 수집 시작
const profilePromise = collectCpuProfile(2000)
// Profiler.start가 실행될 때까지 한 틱 양보한다
await new Promise((r) => setImmediate(r))

// 수집 중 CPU 작업 실행
const start = performance.now()
fibonacci(40)
console.log(`fibonacci(40) 완료: ${(performance.now() - start).toFixed(0)}ms`)

// 프로파일 저장
const profile = await profilePromise
writeFileSync('cpu-profile.cpuprofile', JSON.stringify(profile))
console.log(`프로파일 저장 완료: ${profile.nodes.length}개 노드`)
