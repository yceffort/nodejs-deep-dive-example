/**
 * 예제 3.31 길이 접두사 프로토콜 사용 예시
 * 실행: node examples/part3/3-2/3-2-31-tcp-protocol-example.js
 */

const net = require('net');

const server = net.createServer((socket) => {
  const parser = new LengthPrefixParser((message) => {
    console.log('받은 메시지:', message.toString('utf8'));
  });

  socket.on('data', (chunk) => {
    parser.push(chunk);
  });
});

server.listen(3000);

// 클라이언트에서 메시지 전송
function sendMessage(socket, text) {
  const payload = Buffer.from(text, 'utf8');
  const header = Buffer.alloc(4);
  header.writeUInt32BE(payload.length, 0);
  socket.write(Buffer.concat([header, payload]));
}
