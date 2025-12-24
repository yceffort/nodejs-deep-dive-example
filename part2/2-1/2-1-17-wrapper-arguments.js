/**
 * 예제 2.1.17 arguments로 래퍼 함수 매개변수 확인
 *
 * 실행 방법:
 *   node examples/part2/2-1/2-1-17-wrapper-arguments.js
 */

console.log('=== arguments 객체로 래퍼 함수 매개변수 확인 ===\n')

console.log('arguments.length:', arguments.length)  // 5

console.log('\n각 매개변수 확인:')
console.log('arguments[0] === exports:', arguments[0] === exports)      // true
console.log('arguments[1] === require:', arguments[1] === require)      // true
console.log('arguments[2] === module:', arguments[2] === module)        // true
console.log('arguments[3] === __filename:', arguments[3] === __filename) // true
console.log('arguments[4] === __dirname:', arguments[4] === __dirname)   // true

console.log('\n매개변수 순서: exports, require, module, __filename, __dirname')
