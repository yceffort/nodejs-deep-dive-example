// examples/part1/1-4/1-4-4-order-matters.js
const EventEmitter = require('events')

class DataStream extends EventEmitter {
  constructor() {
    super()
    // queueMicrotask 사용 - Microtask Queue에 등록
    queueMicrotask(() => this.emit('ready'))
  }
}

const stream = new DataStream()

// 동기적으로 핸들러 등록 (생성 직후)
stream.on('ready', () => console.log('ready 이벤트 수신!'))

console.log('동기 코드 완료')

// 출력:
// 동기 코드 완료
// ready 이벤트 수신!
