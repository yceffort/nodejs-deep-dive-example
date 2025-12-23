/**
 * 예제 2.1.9 모듈 캐싱 동작 확인 - main
 *
 * 실행 방법:
 *   node examples/part2/2-1/2-1-3-cache-main.js
 *
 * 예상 출력:
 *   counter.js 로드됨  (한 번만 출력됨)
 *   counter3.getCount(): 2
 *   counter1 === counter2: true
 */

const counter1 = require('./2-1-3-cache-counter')
const counter2 = require('./2-1-3-cache-counter')
const counter3 = require('./2-1-3-cache-counter')

counter1.increment()
counter2.increment()

console.log('counter3.getCount():', counter3.getCount())  // 2
console.log('counter1 === counter2:', counter1 === counter2)  // true
