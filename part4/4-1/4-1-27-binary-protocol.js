/**
 * 예제 4.1.27 Length-prefixed 바이너리 프로토콜 서버
 * 실행: node examples/part4/4-1/4-1-27-binary-protocol.js
 */

const net = require('net');

// 메시지 인코딩: [4바이트 길이][페이로드]
function encodeMessage(payload) {
  const data = Buffer.from(payload, 'utf-8');
  const header = Buffer.alloc(4);
  header.writeUInt32BE(data.length, 0);
  return Buffer.concat([header, data]);
}

// 메시지 디코딩: 버퍼에서 완전한 메시지 추출
function decodeMessages(buffer) {
  const messages = [];
  let offset = 0;

  while (offset + 4 <= buffer.length) {
    const length = buffer.readUInt32BE(offset);
    if (offset + 4 + length > buffer.length) break;

    const payload = buffer.slice(offset + 4, offset + 4 + length).toString('utf-8');
    messages.push(payload);
    offset += 4 + length;
  }

  return { messages, remaining: buffer.slice(offset) };
}

const server = net.createServer((socket) => {
  let buffer = Buffer.alloc(0);

  socket.on('data', (data) => {
    buffer = Buffer.concat([buffer, data]);
    const { messages, remaining } = decodeMessages(buffer);
    buffer = remaining;

    for (const msg of messages) {
      console.log('수신:', msg);
      socket.write(encodeMessage(`RE: ${msg}`));
    }
  });

  socket.on('error', (err) => {
    console.error('소켓 에러:', err.message);
  });
});

server.listen(0, '127.0.0.1', () => {
  const { port } = server.address();
  console.log('바이너리 프로토콜 서버 시작:', port);

  const client = net.connect({ port, host: '127.0.0.1' }, () => {
    client.write(encodeMessage('hello'));
    client.write(encodeMessage('world'));
    client.write(encodeMessage('done'));
  });

  let clientBuffer = Buffer.alloc(0);
  let received = 0;

  client.on('data', (data) => {
    clientBuffer = Buffer.concat([clientBuffer, data]);
    const { messages, remaining } = decodeMessages(clientBuffer);
    clientBuffer = remaining;

    for (const msg of messages) {
      console.log('응답:', msg);
      received += 1;
      if (received >= 3) {
        client.end();
      }
    }
  });

  client.on('end', () => {
    server.close();
  });
});
