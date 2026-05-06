/**
 * 예제 2.1.21 exports에 속성 추가
 * 실행: node examples/part2/2-1/2-1-21-exports-assign.js
 */
// examples/part2/2-1/2-1-21-exports-assign.js
exports.foo = 'bar';
console.log(module.exports.foo);  // 'bar'
console.log(exports === module.exports);  // true (여전히 같은 객체)
