// examples/part1/1-4/1-4-5-starvation-promise.js
import fs from 'fs'

fs.readFile(import.meta.filename, () => {
  console.log('파일 읽기 완료!')
})

// 재귀적 Promise
let count = 0
function recursivePromise() {
  if (count++ < 1000000) {
    Promise.resolve().then(recursivePromise)
  }
}
recursivePromise()

console.log('동기 코드 완료')
