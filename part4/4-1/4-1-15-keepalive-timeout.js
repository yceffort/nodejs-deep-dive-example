/**
 * 예제 4.1.15 Keep-Alive와 타임아웃으로 좀비 연결 감지
 * 실행: node examples/part4/4-1/4-1-15-keepalive-timeout.js
 */

const net = require('net');
const connections = new Set();

const server = net.createServer((socket) => {
  connections.add(socket);
  console.log(`연결 수: ${connections.size}`);

  // Keep-Alive 활성화 (3초 후 프로브)
  socket.setKeepAlive(true, 3000);

  // 5초 동안 데이터가 없으면 타임아웃
  socket.setTimeout(5000);

  socket.on('timeout', () => {
    console.log('타임아웃: 연결 종료');
    socket.end();
  });

  socket.on('close', () => {
    connections.delete(socket);
    console.log(`연결 수: ${connections.size}`);
    if (connections.size === 0) {
      server.close();
    }
  });

  socket.on('error', (err) => {
    console.error('소켓 에러:', err.code);
  });
});

server.listen(0, '127.0.0.1', () => {
  const { port } = server.address();
  const client = net.connect({ port, host: '127.0.0.1' }, () => {
    client.write('hello\n');
  });

  client.on('end', () => {
    client.destroy();
  });

  client.on('close', () => {
    setTimeout(() => server.close(), 200);
  });
});
