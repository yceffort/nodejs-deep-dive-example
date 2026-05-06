/**
 * 예제 2.3.41 클래스 동일성 검증
 * 실행: node examples/part2/2-3/2-3-41-class-identity.mjs
 *
 * 주의: 이 파일은 개념을 설명하기 위한 의사코드다. 외부 패키지나 가상 모듈에 의존하므로 node로 직접 실행되지 않는다.
 * @kind PSEUDOCODE
 * @demo 클래스 동일성 검증 의사코드 (my-package 의존)
 */
// 검증
import { ValidationError as ESMError } from 'my-package'  // ESM 진입점
const { ValidationError: CJSError } = require('my-package')  // CommonJS 진입점

console.log(ESMError === CJSError)  // true