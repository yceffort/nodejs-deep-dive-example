/**
 * 예제 2.1.15 래퍼 함수 매개변수는 전역이 아니다
 * 실행: node examples/part2/2-1/2-1-15-wrapper-params.js
 */
// examples/part2/2-1/2-1-15-wrapper-params.js
// 전역 객체에는 이 변수들이 없다
console.log(global.exports)     // undefined
console.log(global.require)     // undefined
console.log(global.module)      // undefined
console.log(global.__filename)  // undefined
console.log(global.__dirname)   // undefined

// 하지만 모듈 안에서는 접근 가능하다
console.log(typeof exports)     // 'object'
console.log(typeof require)     // 'function'
console.log(typeof module)      // 'object'
console.log(typeof __filename)  // 'string'
console.log(typeof __dirname)   // 'string'
