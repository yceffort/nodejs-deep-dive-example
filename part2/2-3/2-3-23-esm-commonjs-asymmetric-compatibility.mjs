/**
 * 예제 2.3.23 ESM과 CommonJS 간의 비대칭적 호환성
 * 실행: node examples/part2/2-3/2-3-23-esm-commonjs-asymmetric-compatibility.mjs
 */
// ESM에서 CommonJS import 가능
import { something } from './index.cjs'  // ✅ 동작

// CommonJS에서 ESM require 불가능
const { something } = require('./index.mjs')  // ❌ 에러