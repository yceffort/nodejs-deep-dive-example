// examples/part1/1-4/1-4-1-eventemitter-problem.js
const EventEmitter = require('events')

class MyEmitter extends EventEmitter {
  constructor() {
    super()
    // 문제: 생성자에서 바로 이벤트를 발생시키면?
    this.emit('ready')
  }
}

const emitter = new MyEmitter()
emitter.on('ready', () => console.log('ready 이벤트 수신!'))
