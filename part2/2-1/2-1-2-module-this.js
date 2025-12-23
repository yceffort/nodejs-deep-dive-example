/**
 * 예제 2.1.7 모듈 최상위에서 this의 정체
 *
 * 실행 방법:
 *   node examples/part2/2-1/2-1-2-module-this.js
 */

console.log('this === module.exports:', this === module.exports)  // true

this.foo = 'bar'
console.log('module.exports.foo:', module.exports.foo)  // 'bar'

// this에 할당한 값이 module.exports에도 반영된다
this.baz = 'qux'
console.log('전체 module.exports:', module.exports)  // { foo: 'bar', baz: 'qux' }
