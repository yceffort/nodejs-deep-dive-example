/**
 * 예제 4.1.21 `WeakMap` 기반 연결 메타데이터 관리
 * 실행: node examples/part4/4-1/4-1-21-weakmap-connections.js
 */

const net = require('net');
const connections = new WeakMap();

const server = net.createServer((socket) => {
  const metadata = {
    connectedAt: Date.now(),
    remoteAddress: socket.remoteAddress,
    remotePort: socket.remotePort
  };

  connections.set(socket, metadata);

  socket.on('data', () => {});

  socket.on('end', () => {
    // WeakMap은 자동으로 정리되므로 delete 불필요
    console.log('연결 종료:', metadata.remoteAddress);
    socket.end();
  });

  socket.on('close', () => {
    server.close();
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
