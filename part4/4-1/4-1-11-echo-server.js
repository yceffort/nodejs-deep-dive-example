/**
 * 예제 4.1.11 간단한 Echo 서버와 클라이언트
 * 실행: node examples/part4/4-1/4-1-11-echo-server.js
 */

const net = require('net');

const server = net.createServer((socket) => {
  console.log(`클라이언트 연결: ${socket.remoteAddress}:${socket.remotePort}`);

  socket.on('data', (data) => {
    // 받은 데이터를 그대로 돌려줌
    socket.write(data);
  });

  socket.on('end', () => {
    console.log('클라이언트 연결 종료');
  });
});

server.listen(0, '127.0.0.1', () => {
  const { port } = server.address();
  console.log('서버가 대기 중:', port);

  const client = net.connect({ port, host: '127.0.0.1' }, () => {
    client.write('ping\n');
  });

  client.on('data', (data) => {
    console.log('서버 응답:', data.toString().trim());
    client.end();
  });

  client.on('end', () => {
    server.close();
  });
});
