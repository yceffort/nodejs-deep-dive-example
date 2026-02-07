/**
 * 예제 4.1.10 `drain` 이벤트를 감싼 쓰기 헬퍼
 * 실행: node examples/part4/4-1/4-1-10-write-helper.js
 */

const net = require('net');

function writeData(socket, data, totalChunks) {
  let sent = 0;

  const send = () => {
    while (sent < totalChunks) {
      if (!socket.write(data)) {
        // 버퍼 가득 참, drain을 기다린 뒤 재개
        socket.once('drain', send);
        return;
      }
      sent += 1;
    }

    socket.end();
  };

  send();
}

const server = net.createServer((socket) => {
  const chunk = Buffer.alloc(16 * 1024, 'b');
  writeData(socket, chunk, 120);
});

server.listen(0, '127.0.0.1', () => {
  const { port } = server.address();
  const client = net.connect({ port, host: '127.0.0.1' });

  let received = 0;
  client.on('data', (data) => {
    received += data.length;
  });

  client.on('end', () => {
    console.log('수신 완료:', received);
    server.close();
  });
});
