/**
 * 예제 2.1.15 래퍼 함수 매개변수는 전역이 아니다
 *
 * 실행 방법:
 *   node examples/part2/2-1/2-1-15-wrapper-params.js
 */

console.log('=== 전역 객체에서 확인 ===')
console.log('global.exports:', global.exports)      // undefined
console.log('global.require:', global.require)      // undefined
console.log('global.module:', global.module)        // undefined
console.log('global.__filename:', global.__filename) // undefined
console.log('global.__dirname:', global.__dirname)   // undefined

console.log('\n=== 모듈 스코프에서 확인 ===')
console.log('typeof exports:', typeof exports)      // 'object'
console.log('typeof require:', typeof require)      // 'function'
console.log('typeof module:', typeof module)        // 'object'
console.log('typeof __filename:', typeof __filename) // 'string'
console.log('typeof __dirname:', typeof __dirname)   // 'string'

console.log('\n=== 실제 값 ===')
console.log('__filename:', __filename)
console.log('__dirname:', __dirname)
