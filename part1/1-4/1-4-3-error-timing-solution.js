// examples/part1/1-4/1-4-3-error-timing-solution.js
const EventEmitter = require('events')

class DataLoader extends EventEmitter {
  constructor(url) {
    super()
    // 해결: nextTick으로 에러 발생을 지연
    if (!url) {
      process.nextTick(() => {
        this.emit('error', new Error('URL is required'))
      })
    }
  }
}

const loader = new DataLoader()  // url 없이 생성
loader.on('error', err => console.log('에러 처리:', err.message))
// 출력: 에러 처리: URL is required
