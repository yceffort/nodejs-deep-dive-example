/**
 * 예제 2.1.8 모듈 캐싱 동작 확인 (main)
 * 실행: node examples/part2/2-1/2-1-8-main.js
 */
// examples/part2/2-1/2-1-8-main.js
const counter1 = require('./2-1-8-counter')
const counter2 = require('./2-1-8-counter')
const counter3 = require('./2-1-8-counter')

counter1.increment()
counter2.increment()

console.log(counter3.getCount())  // 2
console.log(counter1 === counter2)  // true
