// examples/part1/1-4/1-4-3-stack-safe.js
function processArray(arr, callback) {
  if (arr.length === 0) return callback()

  processItem(arr[0], () => {
    // nextTick으로 콜 스택을 비운다
    process.nextTick(() => {
      processArray(arr.slice(1), callback)
    })
  })
}

function processItem(item, done) {
  done()
}

const largeArray = new Array(10000).fill(1)
processArray(largeArray, () => console.log('완료'))
// 출력: 완료 (스택 오버플로우 없음)
