/**
 * SSE 브로드캐스트에서의 이벤트 리스너 누수
 *
 * 실행: node examples/part8/8-3/8-3-4-event-listener-leak.js
 *
 * SSE(Server-Sent Events) 클라이언트마다 공유 EventEmitter에 리스너를 등록하지만,
 * 연결 종료 시 리스너를 해제하지 않는다.
 */
import { createServer } from 'node:http'
import { EventEmitter } from 'node:events'

// 실시간 데이터 브로드캐스트 버스 (예: 주가 업데이트, 알림 시스템)
const broadcast = new EventEmitter()

// 외부 데이터 소스 시뮬레이션
setInterval(() => {
  broadcast.emit('update', {
    symbol: 'AAPL',
    price: (150 + Math.random() * 10).toFixed(2),
  })
}, 5000)

// --- 누수 패턴: 연결 종료 시 리스너 미해제 ---
const server = createServer((req, res) => {
  if (req.url !== '/events') {
    res.writeHead(200)
    res.end('ok')
    return
  }

  res.writeHead(200, {
    'Content-Type': 'text/event-stream',
    'Cache-Control': 'no-cache',
    Connection: 'keep-alive',
  })

  // 브로드캐스트 이벤트를 이 클라이언트에게 전달
  broadcast.on('update', (data) => {
    // 이 콜백은 res를 클로저로 캡처한다
    res.write(`data: ${JSON.stringify(data)}\n\n`)
  })

  // 클라이언트가 연결을 끊어도 리스너가 broadcast에 남는다.
  // 닫힌 res 객체와 콜백 클로저가 GC되지 않는다.
})

// 리스너 수 추적
setInterval(() => {
  const count = broadcast.listenerCount('update')
  const mem = process.memoryUsage()
  console.log(
    `listeners: ${count}, heapUsed: ${Math.round(mem.heapUsed / 1024 / 1024)}MB`
  )
}, 2000)

server.listen(3000, () => {
  console.log('listening on 3000')
  console.log(
    'run: for i in $(seq 1 20); do curl -s -N --max-time 1 http://localhost:3000/events > /dev/null; done'
  )
})
