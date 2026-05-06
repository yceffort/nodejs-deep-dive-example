/**
 * 예제 2.3.25 ESM 래퍼 파일
 * 실행: node examples/part2/2-3/2-3-25-wrapper.mjs
 *
 * 주의: 이 파일은 개념을 설명하기 위한 의사코드다. 외부 패키지나 가상 모듈에 의존하므로 node로 직접 실행되지 않는다.
 * @kind PSEUDOCODE
 * @demo ESM 래퍼 패턴 시연 (./src/index.cjs 가상 경로)
 */
// wrapper.mjs (ESM 래퍼)
import cjs from './src/index.cjs'

export const getInstance = cjs.getInstance
export const ValidationError = cjs.ValidationError

// 또는 더 간단하게
export { getInstance, ValidationError } from './src/index.cjs'