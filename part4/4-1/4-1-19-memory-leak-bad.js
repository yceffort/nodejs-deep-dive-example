/**
 * 예제 4.1.19 연결 정리 누락으로 인한 누수 패턴
 * 실행: node examples/part4/4-1/4-1-19-memory-leak-bad.js
 */

const net = require('net');

// 잘못된 예: 메모리 누수 발생
const connections = new Map();

const server = net.createServer((socket) => {
  const id = `${socket.remoteAddress}:${socket.remotePort}`;
  connections.set(id, socket);

  socket.on('data', (data) => {
    console.log(`[${id}] 수신:`, data.toString().trim());
  });

  socket.on('end', () => {
    console.log(`[${id}] 연결 종료`);
    // 문제: connections에서 제거하지 않음
  });
});

server.listen(0, '127.0.0.1', () => {
  const { port } = server.address();
  console.log(`서버 시작, 현재 연결 수: ${connections.size}`);

  const client = net.connect({ port, host: '127.0.0.1' }, () => {
    client.end('bye\n');
  });

  client.on('close', () => {
    console.log(`종료 후 연결 수: ${connections.size}`);
    server.close();
  });
});
