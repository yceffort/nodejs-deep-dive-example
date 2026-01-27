/**
 * 예제 1.4.10 nextTick 없는 EventEmitter의 문제
 * 실행: node examples/part1/1-4/1-4-2-eventemitter-problem.js
 */
// examples/part1/1-4/1-4-2-eventemitter-problem.js
// EventEmitter 패턴 - nextTick 없이는 동작하지 않는다
const EventEmitter = require('events')

class Server extends EventEmitter {
  constructor() {
    super()
    // 문제: 생성자에서 바로 emit하면?
    this.emit('ready')  // 리스너가 아직 등록되지 않음!
  }
}

const server = new Server()
server.on('ready', () => console.log('서버 준비 완료'))
