/**
 * 예제 2.1.33 순환 참조 메인 파일
 *
 * 실행 방법:
 *   node examples/part2/2-1/2-1-33-circular-main.js
 *
 * 예상 출력:
 *   main.js 시작
 *   a.js 시작
 *   b.js 시작
 *   b.js에서 a.done: false   ← 불완전한 exports 반환!
 *   b.js 끝
 *   a.js에서 b.done: true
 *   a.js 끝
 *   main.js에서 a.done: true b.done: true
 */

console.log('main.js 시작')
const a = require('./2-1-33-circular-a')
const b = require('./2-1-33-circular-b')
console.log('main.js에서 a.done:', a.done, 'b.done:', b.done)
