/**
 * 예제 4.1.1 서버 소켓과 클라이언트 소켓의 기본 흐름
 * 실행: node examples/part4/4-1/4-1-1-socket-basics.js
 */

const net = require('net');

const server = net.createServer((socket) => {
  // Socket은 Duplex Stream이자 파일 디스크립터의 추상화
  console.log('클라이언트 연결됨');
  console.log('로컬 주소:', socket.localAddress, socket.localPort);
  console.log('원격 주소:', socket.remoteAddress, socket.remotePort);

  socket.on('data', (data) => {
    // 받은 데이터를 로그로 남긴 뒤 응답 전송
    console.log('받은 데이터:', data.toString().trim());
    socket.end('Hello from server\n');
  });
});

server.listen(0, '127.0.0.1', () => {
  const { port } = server.address();
  const client = net.connect({ port, host: '127.0.0.1' }, () => {
    // 서버로 메시지 전송
    client.write('Hello from client\n');
  });

  client.on('data', (data) => {
    console.log('서버 응답:', data.toString().trim());
    client.end();
  });

  client.on('end', () => {
    server.close();
  });
});
