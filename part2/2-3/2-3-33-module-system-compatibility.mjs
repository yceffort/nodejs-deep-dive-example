/**
 * 예제 2.3.33 모듈 시스템 간 호환성 제약
 * 실행: node examples/part2/2-3/2-3-33-module-system-compatibility.mjs
 */
// ❌ 불가능: CommonJS에서 ESM 상태 파일 require
const state = require('./state.mjs')  // 에러

// ✅ 가능: ESM에서 CommonJS 상태 파일 import
import state from './state.cjs'