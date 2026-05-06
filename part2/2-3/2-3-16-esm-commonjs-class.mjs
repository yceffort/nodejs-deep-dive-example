/**
 * 예제 2.3.16 ESM과 CommonJS 클래스의 불일치
 * 실행: node examples/part2/2-3/2-3-16-esm-commonjs-class.mjs
 *
 * 주의: 이 파일은 개념을 설명하기 위한 의사코드다. 외부 패키지나 가상 모듈에 의존하므로 node로 직접 실행되지 않는다.
 * @kind PSEUDOCODE
 * @demo ESM/CJS 클래스 불일치 시연 (외부 패키지 my-errors 의존)
 */
// ESM 버전
import { ValidationError as ESMValidationError } from 'my-errors'

// CommonJS 버전
const { ValidationError: CJSValidationError } = require('my-errors')

console.log(ESMValidationError === CJSValidationError)  // false
console.log(ESMValidationError.prototype === CJSValidationError.prototype)  // false