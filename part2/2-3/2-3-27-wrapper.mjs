/**
 * 예제 2.3.27 Named exports를 제공하는 ESM 래퍼
 * 실행: node examples/part2/2-3/2-3-27-wrapper.mjs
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