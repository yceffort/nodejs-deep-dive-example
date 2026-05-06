/**
 * 예제 7.4.3.1 process.exit()로 인한 비동기 I/O 유실
 * 실행: node examples/part7/7-4/7-4-3-exit-data-loss.js
 *
 * process.exit()는 이벤트 루프를 즉시 중단한다.
 * 비동기 writeFile 콜백이 호출되기 전에 프로세스가 종료되어 데이터가 유실된다.
 */

import fs from 'node:fs'
import { Buffer } from 'node:buffer'
import { tmpdir } from 'node:os'
import { join } from 'node:path'

// 1MB 데이터를 비동기로 기록
const data = Buffer.alloc(1024 * 1024, 'A')
const output = join(tmpdir(), 'nodejs-deep-dive-exit-data-loss.tmp')

fs.writeFile(output, data, (err) => {
  // process.exit()가 먼저 실행되므로 이 콜백은 호출되지 않는다
  if (err) console.error('쓰기 실패:', err)
  else console.log('쓰기 완료')
})

console.log('writeFile 요청 후 즉시 process.exit() 호출')
process.exit(0)
// output 파일은 없거나 불완전할 수 있다
