/**
 * 예제 4.5.6 지수 백오프 + 지터 재연결 구현
 * 실행: node examples/ch04/4-5/4-5-6-reconnect.js
 * 사전 설치: npm install ws
 */

import WebSocket from 'ws'

class ReconnectingWebSocket {
  constructor(url, options = {}) {
    this.url = url
    this.maxRetries = options.maxRetries ?? 10
    this.baseDelay = options.baseDelay ?? 1000 // 초기 대기 시간(ms)
    this.maxDelay = options.maxDelay ?? 30_000 // 최대 대기 시간(ms)
    this.retryCount = 0
    this.ws = null
    this.connect()
  }

  connect() {
    this.ws = new WebSocket(this.url)

    this.ws.on('open', () => {
      console.log(`연결 성공 (재시도 ${this.retryCount}회 후)`)
      this.retryCount = 0 // 성공 시 카운터 초기화
    })

    this.ws.on('message', (data) => {
      console.log(`수신: ${data}`)
    })

    this.ws.on('close', (code) => {
      console.log(`연결 종료 (코드: ${code})`)
      if (this.shouldReconnect(code)) {
        this.scheduleReconnect()
      } else {
        console.log('재연결 대상이 아닌 종료 코드')
      }
    })

    this.ws.on('error', (err) => {
      console.error(`에러: ${err.message}`)
      // error 이벤트 후 close 이벤트가 자동으로 발생한다
    })
  }

  shouldReconnect(code) {
    // 1001(Going Away)은 종료 맥락에 따라 달라진다.
    // 이 예제는 서버 재시작 같은 일시적 종료를 재연결 대상으로 본다.
    const noReconnectCodes = [1000, 1002, 1003, 1009]
    if (noReconnectCodes.includes(code)) return false
    return this.retryCount < this.maxRetries
  }

  scheduleReconnect() {
    // 지수 백오프: baseDelay * 2^retryCount
    const exponentialDelay = this.baseDelay * Math.pow(2, this.retryCount)
    const delay = Math.min(exponentialDelay, this.maxDelay)

    // 지터: 대기 시간의 ±25%를 랜덤으로 변동
    const jitter = delay * 0.25 * (Math.random() * 2 - 1)
    const actualDelay = Math.max(0, Math.round(delay + jitter))

    this.retryCount++
    console.log(
      `재연결 대기: ${actualDelay}ms ` +
        `(시도 ${this.retryCount}/${this.maxRetries})`,
    )

    setTimeout(() => {
      if (this.maxRetries > 0) this.connect()
    }, actualDelay)
  }

  send(data) {
    if (this.ws && this.ws.readyState === WebSocket.OPEN) {
      this.ws.send(data)
    }
  }

  close() {
    this.maxRetries = 0 // 수동 종료 시 재연결 방지
    if (this.ws) this.ws.close(1000, '수동 종료')
  }
}

// 사용 예시
const client = new ReconnectingWebSocket('ws://localhost:8080', {
  maxRetries: 5,
  baseDelay: 1000,
  maxDelay: 16_000,
})
