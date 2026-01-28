/**
 * 예제 2.1.3 모듈 최상위에서 this의 정체
 * 실행: node examples/part2/2-1/2-1-3-top-level-this.js
 */
// examples/part2/2-1/2-1-3-top-level-this.js
console.log(this === module.exports)  // true

this.foo = 'bar'
console.log(module.exports.foo)       // 'bar'
