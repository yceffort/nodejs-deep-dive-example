/**
 * 예제 1.4.11 nextTick을 활용한 해결
 * 실행: node examples/part1/1-4/1-4-2-eventemitter-solution.js
 */
// examples/part1/1-4/1-4-2-eventemitter-solution.js
// 해결책: nextTick으로 이벤트 발생을 미룬다
const EventEmitter = require('events')

class Server extends EventEmitter {
  constructor() {
    super()
    process.nextTick(() => this.emit('ready'))
  }
}

const server = new Server()
server.on('ready', () => console.log('서버 준비 완료'))
// 출력: 서버 준비 완료
