/**
 * 예제 3.31 길이 접두사 프로토콜 사용 예시
 * 실행: node examples/part3/3-2/3-2-31-tcp-protocol-example.js
 */

const net = require('net');

class LengthPrefixParser {
  constructor(onMessage) {
    this.onMessage = onMessage;
    this.buffer = Buffer.alloc(0);
    this.expectedLength = null;
  }

  push(chunk) {
    this.buffer = Buffer.concat([this.buffer, chunk]);

    while (true) {
      if (this.expectedLength === null) {
        if (this.buffer.length < 4) {
          break;
        }
        this.expectedLength = this.buffer.readUInt32BE(0);
        this.buffer = this.buffer.subarray(4);
      }

      if (this.buffer.length < this.expectedLength) {
        break;
      }

      const message = this.buffer.subarray(0, this.expectedLength);
      this.onMessage(message);

      this.buffer = this.buffer.subarray(this.expectedLength);
      this.expectedLength = null;
    }
  }
}

const server = net.createServer((socket) => {
  const parser = new LengthPrefixParser((message) => {
    console.log('받은 메시지:', message.toString('utf8'));
    socket.end();
    server.close();
  });

  socket.on('data', (chunk) => {
    parser.push(chunk);
  });

  socket.on('error', (err) => {
    console.error('소켓 오류:', err.message);
  });
});

server.on('error', (err) => {
  console.warn('서버 listen 실패, 시뮬레이션으로 대체:', err.code);
  const parser = new LengthPrefixParser((message) => {
    console.log('받은 메시지:', message.toString('utf8'));
  });
  const payload = Buffer.from('hello', 'utf8');
  const header = Buffer.alloc(4);
  header.writeUInt32BE(payload.length, 0);
  parser.push(Buffer.concat([header, payload]));
});

server.listen(0, '127.0.0.1', () => {
  const { port } = server.address();
  const client = net.createConnection({ port, host: '127.0.0.1' }, () => {
    sendMessage(client, 'hello');
  });

  client.on('error', (err) => {
    console.error('클라이언트 오류:', err.message);
  });
});

// 클라이언트에서 메시지 전송
function sendMessage(socket, text) {
  const payload = Buffer.from(text, 'utf8');
  const header = Buffer.alloc(4);
  header.writeUInt32BE(payload.length, 0);
  socket.write(Buffer.concat([header, payload]));
}
