/**
 * 예제 2.3.1 ESM과 CommonJS에서 같은 싱글톤이 분리되는 사례
 * 실행: node examples/part2/2-3/2-3-1-app.mjs
 */
// app.mjs
import { createRequire } from 'node:module'
import { getInstance as getEsmInstance } from 'my-singleton'

const require = createRequire(import.meta.url)
const { getInstance: getCjsInstance } = require('./legacy.cjs')

const instance1 = getEsmInstance()
const instance2 = getCjsInstance()

console.log(instance1 === instance2)  // false — 왜?