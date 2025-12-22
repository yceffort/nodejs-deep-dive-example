// examples/part1/1-4/1-4-3-stack-overflow.js
function processArray(arr, callback) {
  if (arr.length === 0) return callback()

  // 동기적 재귀 - 콜 스택이 쌓인다
  processItem(arr[0], () => {
    processArray(arr.slice(1), callback)
  })
}

function processItem(item, done) {
  // 동기적으로 완료
  done()
}

// 10000개 요소 처리 시도
const largeArray = new Array(10000).fill(1)
processArray(largeArray, () => console.log('완료'))
// RangeError: Maximum call stack size exceeded
