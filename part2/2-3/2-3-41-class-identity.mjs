/**
 * 예제 2.3.41 클래스 동일성 검증
 * 실행: node examples/part2/2-3/2-3-41-class-identity.mjs
 */
// 검증
import { ValidationError as ESMError } from 'my-package'  // ESM 진입점
const { ValidationError: CJSError } = require('my-package')  // CommonJS 진입점

console.log(ESMError === CJSError)  // true