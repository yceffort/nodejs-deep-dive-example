// examples/part1/1-4/1-4-3-inconsistent-api.js
let cache = null

function fetchData(callback) {
  if (cache) {
    // 캐시가 있으면 동기적으로 반환
    callback(cache)
  } else {
    // 캐시가 없으면 비동기적으로 fetch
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
console.log('결과:', result)  // 캐시 여부에 따라 다른 결과!
