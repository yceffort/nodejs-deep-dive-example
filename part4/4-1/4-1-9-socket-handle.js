/**
 * 예제 4.1.9 `_handle`로 네이티브 소켓 정보 확인
 * 실행: node examples/part4/4-1/4-1-9-socket-handle.js
 */

const net = require('net');

const server = net.createServer((socket) => {
  // 연결을 만든 뒤 즉시 종료
  socket.end();
});

server.listen(0, '127.0.0.1', () => {
  const { port } = server.address();
  const client = net.connect({ port, host: '127.0.0.1' }, () => {
    console.log(client._handle); // TCPWrap { ... }
    console.log('fd:', client._handle.fd); // 파일 디스크립터 번호
    client.end();
  });

  client.on('close', () => {
    server.close();
  });
});
