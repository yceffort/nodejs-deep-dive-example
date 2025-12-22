// examples/part1/1-4/1-4-3-consistent-api.js
let cache = null

function fetchData(callback) {
  if (cache) {
    // 캐시가 있어도 nextTick으로 비동기화
    process.nextTick(() => callback(cache))
  } else {
    setTimeout(() => {
      cache = { data: 'fetched' }
      callback(cache)
    }, 100)
  }
}

let result = null
fetchData(data => {
  result = data
})
console.log('결과:', result)  // 항상 null - 일관된 동작!
