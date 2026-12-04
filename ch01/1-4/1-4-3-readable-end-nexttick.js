/**
 * 예제 1.4.21 stream.Readable의 end 이벤트 지연
 * 실행: node examples/ch01/1-4/1-4-3-readable-end-nexttick.js
 */
// examples/ch01/1-4/1-4-3-readable-end-nexttick.js
import EventEmitter from 'events'

class SimpleReadable extends EventEmitter {
  end() {
    process.nextTick(() => this.emit('end'))
  }
}

const stream = new SimpleReadable()
stream.end()
stream.on('end', () => console.log('end 이벤트 수신'))
