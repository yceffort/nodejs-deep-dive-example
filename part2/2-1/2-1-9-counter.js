/**
 * 예제 2.1.9 모듈 캐싱 동작 확인 (counter)
 * 실행: node examples/part2/2-1/2-1-9-main.js
 */
// examples/part2/2-1/2-1-9-counter.js
console.log('counter.js 로드됨')
let count = 0
module.exports = {
  increment: () => ++count,
  getCount: () => count
}
