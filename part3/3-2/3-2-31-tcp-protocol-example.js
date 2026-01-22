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
        if (this.buffer.length < 4) break;
        this.expectedLength = this.buffer.readUInt32BE(0);
        this.buffer = this.buffer.subarray(4);
      }

      if (this.buffer.length < this.expectedLength) break;

      const message = this.buffer.subarray(0, this.expectedLength);
      this.onMessage(message);

      this.buffer = this.buffer.subarray(this.expectedLength);
      this.expectedLength = null;
    }
  }
}

// 클라이언트에서 메시지 전송
function sendMessage(socket, text) {
  const payload = Buffer.from(text, 'utf8');
  const header = Buffer.alloc(4);
  header.writeUInt32BE(payload.length, 0);
  socket.write(Buffer.concat([header, payload]));
}

// 서버 생성
const server = net.createServer((socket) => {
  console.log('클라이언트 연결됨');

  const parser = new LengthPrefixParser((message) => {
    console.log('서버가 받은 메시지:', message.toString('utf8'));
  });

  socket.on('data', (chunk) => {
    parser.push(chunk);
  });

  socket.on('close', () => {
    console.log('클라이언트 연결 종료');
  });
});

server.listen(3000, () => {
  console.log('서버 시작: 포트 3000');

  // 클라이언트 연결
  const client = net.createConnection({ port: 3000 }, () => {
    console.log('클라이언트 연결 성공');

    sendMessage(client, 'Hello, Server!');
    sendMessage(client, '안녕하세요!');
    sendMessage(client, 'This is a length-prefixed protocol example.');

    // 모든 메시지 전송 후 종료
    setTimeout(() => {
      client.end();
      server.close();
    }, 100);
  });
});
