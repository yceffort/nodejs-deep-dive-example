/**
 * 비동기/동기 서버 성능 비교 예제
 *
 * 실행: node examples/part1/1-3/1-3-6-benchmark.js async (또는 sync)
 */
// examples/part1/1-3/1-3-6-benchmark.js
// 동기 vs 비동기 I/O의 차이를 명확히 보여주는 벤치마크
const http = require('http')

const MODE = process.argv[2] || 'async'
const PORT = 3000
const IO_DELAY = 50 // 50ms I/O 지연 시뮬레이션

// I/O 지연을 시뮬레이션하는 함수들
function simulateAsyncIO(callback) {
  // 비동기: 다른 요청을 처리하면서 대기
  setTimeout(() => callback(null, 'async response'), IO_DELAY)
}

function simulateSyncIO() {
  // 동기: 메인 스레드를 블로킹하며 대기
  const start = Date.now()
  while (Date.now() - start < IO_DELAY) {
    // busy wait - 이벤트 루프 완전 블로킹
  }
  return 'sync response'
}

if (MODE === 'async') {
  http.createServer((req, res) => {
    simulateAsyncIO((err, data) => {
      res.end(data)
    })
  }).listen(PORT, () => {
    console.log(`비동기 서버: http://localhost:${PORT}`)
    console.log(`I/O 지연: ${IO_DELAY}ms (비블로킹)`)
  })
} else {
  http.createServer((req, res) => {
    const data = simulateSyncIO()
    res.end(data)
  }).listen(PORT, () => {
    console.log(`동기 서버: http://localhost:${PORT}`)
    console.log(`I/O 지연: ${IO_DELAY}ms (블로킹)`)
  })
}
