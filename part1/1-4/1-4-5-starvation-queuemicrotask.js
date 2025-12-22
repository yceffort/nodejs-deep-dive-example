// examples/part1/1-4/1-4-5-starvation-queuemicrotask.js
const fs = require('fs')

fs.readFile(__filename, () => {
  console.log('파일 읽기 완료!')
})

// 재귀적 queueMicrotask
let count = 0
function recursiveMicrotask() {
  if (count++ < 1000000) {
    queueMicrotask(recursiveMicrotask)
  }
}
recursiveMicrotask()

console.log('동기 코드 완료')
