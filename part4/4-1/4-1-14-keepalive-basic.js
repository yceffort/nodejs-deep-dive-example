/**
 * 예제 4.1.14 `socket.setKeepAlive()` 기본 적용 흐름
 * 실행: node examples/part4/4-1/4-1-14-keepalive-basic.js
 */

const net = require('net');

const server = net.createServer((socket) => {
  // Keep-Alive 활성화
  // enable: true, initialDelay: 10000 (10초 후 첫 프로브)
  socket.setKeepAlive(true, 10000);

  console.log('클라이언트 연결');

  socket.on('data', () => {});

  socket.on('end', () => {
    console.log('클라이언트 정상 종료');
    socket.end();
  });

  socket.on('error', (err) => {
    if (err.code === 'ECONNRESET') {
      console.log('Keep-Alive 프로브 실패로 연결 끊김');
    }
  });

  socket.on('close', () => {
    server.close();
  });
});

server.listen(0, '127.0.0.1', () => {
  const { port } = server.address();
  const client = net.connect({ port, host: '127.0.0.1' }, () => {
    client.write('ping\n');
    client.end();
  });

  client.on('close', () => {
    server.close();
  });
});
