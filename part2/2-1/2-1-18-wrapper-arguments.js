/**
 * 예제 2.1.18 arguments로 래퍼 함수 매개변수 확인
 * 실행: node examples/part2/2-1/2-1-18-wrapper-arguments.js
 */
// examples/part2/2-1/2-1-18-wrapper-arguments.js
console.log(arguments.length)  // 5
console.log(arguments[0] === exports)    // true
console.log(arguments[1] === require)    // true
console.log(arguments[2] === module)     // true
console.log(arguments[3] === __filename) // true
console.log(arguments[4] === __dirname)  // true
