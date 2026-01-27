/**
 * I/O 콜백 내부에서 setImmediate와 setTimeout 순서 비교 예제
 *
 * 실행: node examples/part1/1-3/1-3-5-immediate-vs-timeout-io.js
 */
// examples/part1/1-3/1-3-5-immediate-vs-timeout-io.js
const fs = require('fs')

fs.readFile(__filename, () => {
  setTimeout(() => console.log('timeout'), 0)
  setImmediate(() => console.log('immediate'))
})
