/**
 * 예제 4.1.18 `socket.setTimeout()`으로 Half-Open 감지
 * 실행: node examples/part4/4-1/4-1-18-half-open-timeout.js
 */

const net = require('net');

const server = net.createServer((socket) => {
  console.log('클라이언트 연결:', socket.remoteAddress);

  // 3초 동안 데이터가 오지 않으면 타임아웃
  socket.setTimeout(3000);

  socket.on('timeout', () => {
    console.log('타임아웃 발생, 연결 종료');
    socket.end('타임아웃으로 연결을 종료한다.\n');
  });

  socket.on('data', (data) => {
    // 데이터 수신 시 타이머 리셋
    socket.setTimeout(3000);
    console.log('수신:', data.toString().trim());
  });

  socket.on('error', (err) => {
    console.error('소켓 에러:', err.message);
  });

  socket.on('end', () => {
    console.log('클라이언트가 연결 종료');
  });

  socket.on('close', () => {
    server.close();
  });
});

server.listen(0, '127.0.0.1', () => {
  const { port } = server.address();
  const client = net.connect({ port, host: '127.0.0.1' }, () => {
    client.write('hello\n');
    // 이후 유휴 상태로 두어 타임아웃을 유도
  });

  client.on('data', () => {});

  client.on('end', () => {
    client.destroy();
    server.close();
  });
});
