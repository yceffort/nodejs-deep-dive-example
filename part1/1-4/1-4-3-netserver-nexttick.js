/**
 * 예제 1.4.20 net.Server의 nextTick 패턴
 * 실행: node examples/part1/1-4/1-4-3-netserver-nexttick.js
 */
// examples/part1/1-4/1-4-3-netserver-nexttick.js
const EventEmitter = require('events')

class Server extends EventEmitter {
  connect(client) {
    process.nextTick(() => this.emit('connection', client))
  }
}

const server = new Server()
server.on('connection', client => console.log('연결:', client.id))
server.connect({ id: 1 })
console.log('동기 코드 완료')
