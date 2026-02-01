/**
 * 예제 2.3.16 ESM과 CommonJS 클래스의 불일치
 * 실행: node examples/part2/2-3/2-3-16-esm-commonjs-class.mjs
 */
// ESM 버전
import { ValidationError as ESMValidationError } from 'my-errors'

// CommonJS 버전
const { ValidationError: CJSValidationError } = require('my-errors')

console.log(ESMValidationError === CJSValidationError)  // false
console.log(ESMValidationError.prototype === CJSValidationError.prototype)  // false