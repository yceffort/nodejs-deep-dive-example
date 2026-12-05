/**
 * 예제 6.3.3: spawn()의 스트림 기반 출력 처리
 *
 * spawn()은 ChildProcess를 반환하며 stdout/stderr는 Readable 스트림이다.
 * 출력을 chunk 단위로 수신하므로 exec()의 maxBuffer 제한 없이
 * 대용량 데이터를 처리할 수 있다.
 *
 * 실행: node 6-3-2-spawn-stream.js
 */
import { spawn } from 'node:child_process'

const child = spawn('git', ['log', '--format=%H %s'])

let commitCount = 0

child.stdout.on('data', (chunk) => {
  // 대용량 출력이 chunk 단위로 분할되어 도착한다
  // 줄 중간에서 잘릴 수 있으므로 줄바꿈 개수를 센다
  commitCount += chunk.toString().split('\n').length - 1
})

child.on('close', (code) => {
  console.log(`총 ${commitCount}개 커밋 (종료 코드: ${code})`)
})
