// examples/part1/1-3/1-3-2-poll-phase.js
const fs = require('fs')

console.log('1. 스크립트 시작')

fs.readFile(__filename, () => {
  console.log('2. 파일 읽기 완료 (poll phase)')

  setTimeout(() => {
    console.log('4. setTimeout 콜백 (timers phase)')
  }, 0)

  setImmediate(() => {
    console.log('3. setImmediate 콜백 (check phase)')
  })
})
