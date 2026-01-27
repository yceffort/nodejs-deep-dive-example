/**
 * 예제 1.4.12 nextTick 우선순위에 의존하는 패턴
 * 실행: node examples/part1/1-4/1-4-2-nexttick-priority.js
 */
// examples/part1/1-4/1-4-2-nexttick-priority.js
// 현재 Node.js 동작: nextTick이 Promise보다 먼저
const EventEmitter = require('events')

class ReadableStream extends EventEmitter {
  constructor() {
    super()
    this.buffer = ['chunk']
    // nextTick으로 'readable' 이벤트를 예약
    process.nextTick(() => this.emit('readable'))
  }

  read() {
    return new Promise(resolve => {
      // Promise로 데이터 처리를 예약
      Promise.resolve().then(() => {
        resolve(this.buffer.shift())
      })
    })
  }
}

const stream = new ReadableStream()
stream.on('readable', () => {
  // 이 코드는 nextTick으로 실행됨
  stream.read().then(data => console.log('데이터:', data))
})
