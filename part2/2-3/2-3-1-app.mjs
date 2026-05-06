/**
 * 예제 2.3.1 ESM과 CommonJS에서 같은 싱글톤이 분리되는 사례
 * 실행: node examples/part2/2-3/2-3-1-app.mjs
 *
 * 주의: 이 파일은 개념을 설명하기 위한 의사코드다. 외부 패키지나 가상 모듈에 의존하므로 node로 직접 실행되지 않는다.
 * @kind PSEUDOCODE
 * @demo ESM/CJS 싱글톤 분리 시연 (외부 패키지 my-singleton 의존)
 */
// app.mjs
import { createRequire } from 'node:module'
import { getInstance as getEsmInstance } from 'my-singleton'

const require = createRequire(import.meta.url)
const { getInstance: getCjsInstance } = require('./legacy.cjs')

const instance1 = getEsmInstance()
const instance2 = getCjsInstance()

console.log(instance1 === instance2)  // false: 왜?