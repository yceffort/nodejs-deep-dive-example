/**
 * 예제 4.5.5 서버-클라이언트 핑/퐁 예제
 * 실행: node examples/part4/4-5/4-5-5-ping-pong.js
 * 사전 설치: npm install ws
 */

import { WebSocketServer, WebSocket } from 'ws'

// 서버: 5초마다 Ping 전송
const wss = new WebSocketServer({ port: 8080 })

wss.on('connection', (ws) => {
  console.log('[서버] 클라이언트 연결')
  ws.isAlive = true

  ws.on('pong', () => {
    console.log('[서버] Pong 수신 - 연결 정상')
    ws.isAlive = true
  })

  ws.on('message', (data) => {
    console.log(`[서버] 메시지 수신: ${data}`)
    ws.send(`에코: ${data}`)
  })
})

const interval = setInterval(() => {
  wss.clients.forEach((ws) => {
    if (!ws.isAlive) return ws.terminate()
    if (ws.readyState !== WebSocket.OPEN) return
    ws.isAlive = false
    ws.ping()
    console.log('[서버] Ping 전송')
  })
}, 5_000)

wss.on('close', () => clearInterval(interval))

// 클라이언트: 서버에 연결하고 메시지 전송
setTimeout(() => {
  const client = new WebSocket('ws://localhost:8080')

  client.on('open', () => {
    console.log('[클라이언트] 연결 성공')
    client.send('Hello WebSocket')
  })

  client.on('message', (data) => {
    console.log(`[클라이언트] 수신: ${data}`)
  })

  client.on('ping', (data) => {
    // ws 라이브러리는 Ping 수신 시 자동으로 Pong을 보낸다
    console.log('[클라이언트] Ping 수신 (Pong 자동 응답)')
  })

  // 15초 후 정상 종료
  setTimeout(() => {
    client.close(1000, '테스트 종료')
    setTimeout(() => {
      wss.close()
      console.log('서버 종료')
    }, 1000)
  }, 15_000)
}, 500)
