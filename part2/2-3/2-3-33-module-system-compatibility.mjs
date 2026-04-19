/**
 * 예제 2.3.33 모듈 시스템 간 호환성 제약
 * 실행: node examples/part2/2-3/2-3-33-module-system-compatibility.mjs
 *
 * ⚠️ 이 파일은 개념을 설명하기 위한 의사코드다. 외부 패키지나 가상 모듈에 의존하므로 node로 직접 실행되지 않는다.
 * @kind PSEUDOCODE
 * @demo ESM/CJS 호환성 제약 의사코드
 */
// ❌ 불가능: CommonJS에서 ESM 상태 파일 require
const state = require('./state.mjs')  // 에러

// ✅ 가능: ESM에서 CommonJS 상태 파일 import
import state from './state.cjs'