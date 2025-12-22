// examples/part1/1-4/1-4-5-starvation-nexttick.js
const fs = require('fs')

// I/O 작업 시작
fs.readFile(__filename, () => {
  console.log('파일 읽기 완료!')
})

// 재귀적 nextTick
let count = 0
function recursiveNextTick() {
  if (count++ < 1000000) {
    process.nextTick(recursiveNextTick)
  }
}
recursiveNextTick()

console.log('동기 코드 완료')
