/**
 * 예제 4.1.3 `drain` 이벤트 기반 백프레셔 처리
 * 실행: node examples/part4/4-1/4-1-3-backpressure.js
 */

const net = require('net');

const server = net.createServer((socket) => {
  const chunk = Buffer.alloc(32 * 1024, 'a');
  const totalChunks = 200;
  let sent = 0;

  const writeMore = () => {
    let canWrite = true;
    while (sent < totalChunks && canWrite) {
      // 대용량 데이터를 빠르게 전송
      canWrite = socket.write(chunk);
      sent += 1;
    }

    if (!canWrite) {
      // 내부 버퍼가 가득 참 (highWaterMark 초과)
      console.log('버퍼가 가득 찼습니다. 전송 일시 중지');
      socket.once('drain', () => {
        console.log('버퍼가 비워졌습니다. 전송 재개');
        writeMore();
      });
      return;
    }

    socket.end();
  };

  writeMore();
});

server.listen(0, '127.0.0.1', () => {
  const { port } = server.address();
  const client = net.connect({ port, host: '127.0.0.1' }, () => {
    // 읽기를 잠시 멈춰 백프레셔를 유도
    client.pause();
    setTimeout(() => client.resume(), 200);
  });

  let received = 0;
  client.on('data', (data) => {
    received += data.length;
  });

  client.on('end', () => {
    console.log('수신 완료:', received);
    server.close();
  });
});
