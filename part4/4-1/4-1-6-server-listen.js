/**
 * 예제 4.1.6 `createServer()`와 `listen()` 기본 호출 흐름
 * 실행: node examples/part4/4-1/4-1-6-server-listen.js
 */

const net = require('net');

const server = net.createServer((socket) => {
  // 새 연결 처리
  console.log('클라이언트 연결');
  socket.end();
});

server.listen(0, '127.0.0.1', () => {
  const { port } = server.address();
  console.log('서버가 대기 중:', port);

  const client = net.connect({ port, host: '127.0.0.1' }, () => {
    // 연결을 만든 뒤 종료
    client.end();
  });

  client.on('close', () => {
    server.close();
  });
});
