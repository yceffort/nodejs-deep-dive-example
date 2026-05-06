/**
 * 예제 2.3.16 ESM과 CommonJS 클래스의 불일치
 * 실행: node examples/part2/2-3/2-3-16-esm-commonjs-class.js
 *
 * 주의: 이 파일은 개념을 설명하기 위한 의사코드다. 외부 패키지나 가상 모듈에 의존하므로 node로 직접 실행되지 않는다.
 * @kind PSEUDOCODE
 * @demo instanceof 내부 동작 의사코드
 */
error instanceof ValidationError
// 내부적으로 다음과 유사하게 동작:
// error.__proto__ === ValidationError.prototype
// 또는 error.__proto__.__proto__ === ValidationError.prototype
// ...