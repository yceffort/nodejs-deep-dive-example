// examples/part1/1-4/1-4-5-no-starvation-setimmediate.js
import fs from 'fs'

fs.readFile(import.meta.filename, () => {
  console.log('파일 읽기 완료!')
})

// 재귀적 setImmediate
let count = 0
function recursiveImmediate() {
  if (count++ < 1000) {
    setImmediate(recursiveImmediate)
  }
}
recursiveImmediate()

console.log('동기 코드 완료')
