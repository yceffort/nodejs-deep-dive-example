/**
 * 예제 2.2.75 진입점 모듈 확인
 *
 * 실행 방법:
 *   node examples/part2/2-2/2-2-75-main-check.mjs
 *   또는 상대 경로로:
 *   cd examples/part2/2-2 && node ./2-2-75-main-check.mjs
 *
 * 예상 출력 (직접 실행 시):
 *   이 모듈이 직접 실행됨
 */

import { argv } from 'node:process'
import { realpathSync } from 'node:fs'
import { resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

// 심볼릭 링크와 상대 경로를 정규화하여 비교
const currentFile = realpathSync(fileURLToPath(import.meta.url))
const entryFile = realpathSync(resolve(argv[1]))

if (currentFile === entryFile) {
  console.log('이 모듈이 직접 실행됨')
  // CLI 진입점 로직
} else {
  console.log('다른 모듈에서 import됨')
}
