// examples/part1/1-4/1-4-1-eventemitter-solution.js
const EventEmitter = require('events')

class MyEmitter extends EventEmitter {
  constructor() {
    super()
    // 해결: nextTick으로 이벤트 발생을 미룸
    process.nextTick(() => this.emit('ready'))
  }
}

const emitter = new MyEmitter()
emitter.on('ready', () => console.log('ready 이벤트 수신!'))
