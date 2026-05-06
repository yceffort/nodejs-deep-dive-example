/**
 * 예제 2.1.22 exports 재할당의 문제
 * 실행: node examples/part2/2-1/2-1-22-exports-reassign.js
 */
// examples/part2/2-1/2-1-22-exports-reassign.js
// 잘못된 방법
exports = { foo: 'bar' };

console.log(exports);         // { foo: 'bar' }
console.log(module.exports);  // {} (빈 객체 그대로!)
console.log(exports === module.exports);  // false
