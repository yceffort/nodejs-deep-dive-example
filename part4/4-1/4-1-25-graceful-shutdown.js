/**
 * 예제 4.1.25 우아한 종료(Graceful Shutdown) 흐름
 * 실행: node examples/part4/4-1/4-1-25-graceful-shutdown.js
 */

const net = require('net');

const connections = new Set();

const server = net.createServer((socket) => {
  connections.add(socket);

  socket.on('end', () => {
    connections.delete(socket);
  });

  socket.on('error', (err) => {
    console.error('소켓 에러:', err.message);
    connections.delete(socket);
  });
});

server.listen(0, '127.0.0.1', () => {
  console.log('서버 시작');
  const { port } = server.address();
  const client = net.connect({ port, host: '127.0.0.1' }, () => {
    client.write('hello\n');
  });

  setTimeout(() => {
    process.kill(process.pid, 'SIGTERM');
  }, 200);
});

// SIGTERM 신호 받으면 우아하게 종료
process.on('SIGTERM', () => {
  console.log('SIGTERM 수신, 우아하게 종료 시작');

  // 1. 새 연결 받지 않기
  server.close(() => {
    console.log('서버가 새 연결을 받지 않음');
  });

  // 2. 기존 연결에 종료 알림 보내기
  for (const socket of connections) {
    socket.end('서버가 종료된다.\n');
  }

  // 3. 3초 내에 모든 연결이 닫히지 않으면 강제 종료
  setTimeout(() => {
    console.log('강제 종료: 일부 연결이 닫히지 않음');
    for (const socket of connections) {
      socket.destroy();
    }
    process.exit(0);
  }, 3000);
});
