/**
 * 예제 8.3.6: ELD 임계값 초과 시 자동 프로파일 수집
 *
 * monitorEventLoopDelay()의 max가 임계값을 넘으면
 * 자동으로 10초간 CPU 프로파일을 수집한다.
 *
 * 실행: node examples/part8/8-3/8-3-6-auto-profile-on-eld.js
 */

import { monitorEventLoopDelay } from 'node:perf_hooks'
import { Session } from 'node:inspector/promises'
import { writeFile } from 'node:fs/promises'

const ELD_THRESHOLD_MS = 100
const PROFILE_DURATION_MS = 10_000

const h = monitorEventLoopDelay({ resolution: 20 })
h.enable()

let isProfiling = false

async function captureProfile() {
  if (isProfiling) return
  isProfiling = true

  console.log('[프로파일러] ELD 임계값 초과: 프로파일 수집 시작')

  const session = new Session()
  session.connect()

  await session.post('Profiler.enable')
  await session.post('Profiler.start')

  setTimeout(async () => {
    try {
      const { profile } = await session.post('Profiler.stop')
      await session.post('Profiler.disable')
      session.disconnect()

      const filename = `cpu-${Date.now()}.cpuprofile`
      await writeFile(filename, JSON.stringify(profile))
      console.log(`[프로파일러] 수집 완료: ${filename}`)
    } finally {
      isProfiling = false
    }
  }, PROFILE_DURATION_MS)
}

setInterval(() => {
  const max = h.max / 1e6 // ns to ms

  if (max > ELD_THRESHOLD_MS) {
    captureProfile()
  }

  h.reset()
}, 5000)
