/**
 * 예제 4.5.4 ws 하트비트 구현 (isAlive 플래그 패턴)
 * 실행: node examples/part4/4-5/4-5-4-heartbeat.js
 * 사전 설치: npm install ws
 */

import { WebSocketServer, WebSocket } from 'ws'

const wss = new WebSocketServer({ port: 8080 })

wss.on('connection', (ws) => {
  ws.isAlive = true

  ws.on('pong', () => {
    // Pong 수신 시 연결이 살아 있음을 기록
    ws.isAlive = true
  })

  ws.on('close', () => {
    console.log('클라이언트 연결 종료')
  })
})

// 30초마다 모든 클라이언트에게 Ping 전송
const heartbeatInterval = setInterval(() => {
  wss.clients.forEach((ws) => {
    if (!ws.isAlive) {
      // 이전 Ping에 대한 Pong이 없었으면 연결 종료
      console.log('유령 연결 감지, 종료 처리')
      return ws.terminate()
    }
    if (ws.readyState !== WebSocket.OPEN) return
    ws.isAlive = false
    ws.ping()
  })
}, 30_000)

wss.on('close', () => {
  clearInterval(heartbeatInterval)
})

console.log('WebSocket 서버 시작 (포트 8080)')
