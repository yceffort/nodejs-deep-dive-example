/**
 * 예제 2.3.25 ESM 래퍼 파일
 * 실행: node examples/part2/2-3/2-3-25-wrapper.mjs
 */
// wrapper.mjs (ESM 래퍼)
import cjs from './src/index.cjs'

export const getInstance = cjs.getInstance
export const ValidationError = cjs.ValidationError

// 또는 더 간단하게
export { getInstance, ValidationError } from './src/index.cjs'