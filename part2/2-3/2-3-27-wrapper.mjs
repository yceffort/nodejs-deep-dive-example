/**
 * 예제 2.3.27 Named exports를 제공하는 ESM 래퍼
 * 실행: node examples/part2/2-3/2-3-27-wrapper.mjs
 *
 * 주의: 이 파일은 개념을 설명하기 위한 의사코드다. 외부 패키지나 가상 모듈에 의존하므로 node로 직접 실행되지 않는다.
 * @kind PSEUDOCODE
 * @demo Named exports 래퍼 패턴 시연 (./src/index.cjs 가상 경로)
 */
// wrapper.mjs - Named exports 제공
import cjs from './src/index.cjs'

// 각 export를 명시적으로 분해
export const getInstance = cjs.getInstance
export const ValidationError = cjs.ValidationError
export const createLogger = cjs.createLogger
export const config = cjs.config

// default export도 제공 (선택사항)
export default cjs