/**
 * 예제 2.1.33 순환 참조 기본 예제 (main)
 * 실행: node examples/part2/2-1/2-1-33-main.js
 */
// examples/part2/2-1/2-1-33-main.js
console.log('main.js 시작')
const a = require('./2-1-33-a')
const b = require('./2-1-33-b')
console.log('main.js에서 a.done:', a.done, 'b.done:', b.done)
