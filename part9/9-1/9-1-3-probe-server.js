/**
 * 9.1.3 Liveness/Readiness 분리 Probe 핸들러
 *
 * Liveness는 프로세스 자체의 건강 상태만 점검하고,
 * Readiness는 의존성(DB, 외부 서비스)까지 점검한다.
 * 이 분리는 의존성 일시 장애가 cascading restart로 번지는 것을 차단한다.
 *
 * SIGTERM 수신 시 isReady를 즉시 false로 만들어
 * 다음 Readiness Probe 주기에 503을 응답하도록 한다.
 *
 * 실행: node 9-1-3-probe-server.js
 */
import http from 'node:http'

let isReady = false

async function checkDatabase() {
  // 실제 환경에서는 DB 연결 풀의 ping 등으로 교체
  return true
}

async function checkUpstreamService() {
  // 실제 환경에서는 의존하는 외부 서비스 ping
  return true
}

async function initializeApp() {
  // 캐시 워밍업, 마이그레이션, 설정 로드 등
  await new Promise((resolve) => setTimeout(resolve, 1000))
}

const server = http.createServer(async (req, res) => {
  // Liveness: 프로세스 자체의 건강 상태만 확인
  if (req.url === '/livez') {
    res.writeHead(200, { 'Content-Type': 'application/json' })
    res.end(JSON.stringify({ status: 'ok', uptime: process.uptime() }))
    return
  }

  // Readiness: 의존성까지 점검
  if (req.url === '/readyz') {
    if (!isReady) {
      res.writeHead(503, { 'Content-Type': 'application/json' })
      res.end(JSON.stringify({ status: 'starting' }))
      return
    }
    try {
      await checkDatabase()
      await checkUpstreamService()
      res.writeHead(200, { 'Content-Type': 'application/json' })
      res.end(JSON.stringify({ status: 'ready' }))
    } catch (err) {
      res.writeHead(503, { 'Content-Type': 'application/json' })
      res.end(JSON.stringify({ status: 'unavailable', error: err.message }))
    }
    return
  }

  res.writeHead(404)
  res.end()
})

server.listen(3000, async () => {
  await initializeApp()
  isReady = true
  console.log(`Application ready (PID: ${process.pid})`)
})

process.on('SIGTERM', () => {
  console.log('SIGTERM received, marking unready')
  isReady = false // 다음 Readiness Probe 주기에 503으로 응답
  server.close(() => {
    console.log('Server closed, exiting')
    process.exit(0)
  })
})
