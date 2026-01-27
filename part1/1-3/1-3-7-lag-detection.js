/**
 * 이벤트 루프 지연 감지 예제
 *
 * 실행: node examples/part1/1-3/1-3-7-lag-detection.js
 */
// examples/part1/1-3/1-3-7-lag-detection.js
const http = require('http')

// 이벤트 루프 지연 모니터링
let lastCheck = Date.now()
const LAG_THRESHOLD = 100 // 100ms 이상이면 경고

setInterval(() => {
  const now = Date.now()
  const lag = now - lastCheck - 1000 // 1초마다 체크

  if (lag > LAG_THRESHOLD) {
    console.warn(`⚠️ 이벤트 루프 지연 감지: ${lag}ms`)
  }

  lastCheck = now
}, 1000).unref() // 모니터링 타이머는 프로세스 종료를 막지 않음

const server = http.createServer((req, res) => {
  if (req.url === '/slow') {
    // CPU 바운드 작업으로 이벤트 루프 블로킹
    let sum = 0
    for (let i = 0; i < 1e8; i++) {
      sum += i
    }
    res.end(`sum: ${sum}`)
  } else {
    res.end('Hello')
  }
})

server.listen(3000, () => {
  console.log('서버 시작: http://localhost:3000')
  console.log('/slow 엔드포인트로 이벤트 루프 블로킹 테스트')
})
