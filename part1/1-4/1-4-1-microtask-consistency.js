// examples/part1/1-4/1-4-1-microtask-consistency.js
function fetchData(useCache) {
  if (useCache) {
    // 캐시가 있으면 동기적으로 반환?
    return Promise.resolve({ data: 'cached' })
  }
  // 캐시가 없으면 비동기 fetch (Node.js에서는 시뮬레이션)
  return new Promise(resolve => {
    setTimeout(() => resolve({ data: 'fetched' }), 100)
  })
}

console.log('1. 요청 시작')
fetchData(true).then(result => {
  console.log('3. 데이터 수신:', result.data)
})
console.log('2. 요청 후 작업')
