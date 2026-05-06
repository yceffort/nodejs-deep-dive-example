/**
 * 예제 2.3.33 모듈 시스템 간 호환성 제약
 * 실행: node examples/part2/2-3/2-3-33-module-system-compatibility.mjs
 *
 * 주의: 이 파일은 개념을 설명하기 위한 의사코드다. 외부 패키지나 가상 모듈에 의존하므로 node로 직접 실행되지 않는다.
 * @kind PSEUDOCODE
 * @demo ESM/CJS 호환성 제약 의사코드
 */
// CommonJS 파일에서는 조건부 가능
// const state = require('./state.mjs')  // Node.js 20.19.0+/22.12.0+, TLA 없는 경우만

// 가능: ESM에서 CommonJS 상태 파일 import
import state from './state.cjs'
