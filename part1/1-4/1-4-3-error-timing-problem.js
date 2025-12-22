// examples/part1/1-4/1-4-3-error-timing-problem.js
const EventEmitter = require('events')

class DataLoader extends EventEmitter {
  constructor(url) {
    super()
    // 문제: 동기적으로 에러 발생
    if (!url) {
      this.emit('error', new Error('URL is required'))
    }
  }
}

const loader = new DataLoader()  // url 없이 생성
loader.on('error', err => console.log('에러 처리:', err.message))
// 출력: (아무것도 없음) - 에러 이벤트가 이미 발생한 후에 핸들러 등록
