/**
 * 예제 4.1.20 연결 종료 시 정리로 누수 방지
 * 실행: node examples/part4/4-1/4-1-20-memory-leak-good.js
 */

const net = require('net');
const connections = new Map();

// 올바른 예: 연결 종료 시 정리
const server = net.createServer((socket) => {
  const id = `${socket.remoteAddress}:${socket.remotePort}`;
  connections.set(id, socket);

  console.log(`[${id}] 연결 생성, 현재 ${connections.size}개`);

  const cleanup = () => {
    connections.delete(id);
    console.log(`[${id}] 정리 완료, 현재 ${connections.size}개`);
  };

  socket.on('data', (data) => {
    console.log(`[${id}] 수신:`, data.toString().trim());
  });

  socket.on('end', cleanup);
  socket.on('error', (err) => {
    console.error(`[${id}] 에러:`, err.message);
    cleanup();
  });
});

server.listen(0, '127.0.0.1', () => {
  const { port } = server.address();
  const client = net.connect({ port, host: '127.0.0.1' }, () => {
    client.end('bye\n');
  });

  client.on('close', () => {
    server.close();
  });
});
