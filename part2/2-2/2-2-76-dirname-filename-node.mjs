/**
 * 예제 2.2.76 __dirname, __filename 대체
 * 실행: node examples/part2/2-2/2-2-76-dirname-filename-node.mjs
 */
// examples/part2/2-2/2-2-76-dirname-filename-node.mjs
// 2-2-76-dirname-filename-node.mjs
console.log(import.meta.filename)
// '/Users/dev/project/src/app.js'

console.log(import.meta.dirname)
// '/Users/dev/project/src'

// 런타임에서 import.meta.dirname/filename이 없는 경우 대체 방식
import { fileURLToPath, URL } from 'node:url'
import { dirname } from 'node:path'

const __filename = fileURLToPath(import.meta.url)
const __dirname = dirname(__filename)
