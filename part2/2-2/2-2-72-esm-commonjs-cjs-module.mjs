/**
 * 예제 2.2.72 ESM에서 CommonJS 로드
 * 실행: node examples/part2/2-2/2-2-72-esm-commonjs-cjs-module.mjs
 */
// examples/part2/2-2/2-2-72-esm-commonjs-cjs-module.mjs
// 2-2-72-esm-commonjs-cjs-module.mjs
// 정적 import로 CommonJS 로드
import cjs from './2-2-72-esm-commonjs-cjs-module.cjs'
console.log(cjs.name)        // 'CommonJS Module'
console.log(cjs.greet('ESM'))  // 'Hello, ESM!'

// named import도 가능 (Node.js가 자동 분석)
import { name, greet } from './2-2-72-esm-commonjs-cjs-module.cjs'
