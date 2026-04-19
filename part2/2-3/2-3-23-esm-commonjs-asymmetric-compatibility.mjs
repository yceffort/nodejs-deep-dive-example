/**
 * 예제 2.3.23 ESM과 CommonJS 간의 비대칭적 호환성
 * 실행: node examples/part2/2-3/2-3-23-esm-commonjs-asymmetric-compatibility.mjs
 *
 * ⚠️ 이 파일은 개념을 설명하기 위한 의사코드다. 외부 패키지나 가상 모듈에 의존하므로 node로 직접 실행되지 않는다.
 * @kind PSEUDOCODE
 * @demo ESM/CJS 비대칭 호환성 의사코드
 */
// ESM에서 CommonJS import 가능
import { something } from './index.cjs'  // ✅ 동작

// CommonJS에서 ESM require 불가능
const { something } = require('./index.mjs')  // ❌ 에러