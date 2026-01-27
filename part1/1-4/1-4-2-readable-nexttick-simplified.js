/**
 * 예제 1.4.13 스트림 _read 호출을 nextTick으로 지연
 * 실행: node examples/part1/1-4/1-4-2-readable-nexttick-simplified.js
 */
// examples/part1/1-4/1-4-2-readable-nexttick-simplified.js
const EventEmitter = require('events')

class SimpleReadable extends EventEmitter {
  constructor(chunks) {
    super()
    this.buffer = chunks
    this.reading = false
  }

  read() {
    if (this.reading) return
    this.reading = true
    process.nextTick(() => this._read())
  }

  _read() {
    const chunk = this.buffer.shift()
    if (chunk !== undefined) {
      this.emit('data', chunk)
      this.reading = false
      this.read()
    } else {
      this.emit('end')
    }
  }
}

const stream = new SimpleReadable(['A', 'B'])
stream.on('data', chunk => console.log('data:', chunk))
stream.on('end', () => console.log('end'))
stream.read()
