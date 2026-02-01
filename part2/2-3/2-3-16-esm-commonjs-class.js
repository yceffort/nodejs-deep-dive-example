/**
 * 예제 2.3.16 ESM과 CommonJS 클래스의 불일치
 * 실행: node examples/part2/2-3/2-3-16-esm-commonjs-class.js
 */
error instanceof ValidationError
// 내부적으로 다음과 유사하게 동작:
// error.__proto__ === ValidationError.prototype
// 또는 error.__proto__.__proto__ === ValidationError.prototype
// ...