/**
 * 예제 4.1.5 TIME_WAIT 누적 패턴의 축소 재현
 * 실행: node examples/part4/4-1/4-1-5-time-wait-simulation.js
 */

const net = require('net');

const TOTAL_CONNECTIONS = 200;
let closed = 0;

const server = net.createServer((socket) => {
  // 즉시 종료 -> TIME_WAIT 소켓이 쌓임
  socket.end();
});

server.listen(0, '127.0.0.1', () => {
  const { port } = server.address();

  for (let i = 0; i < TOTAL_CONNECTIONS; i += 1) {
    const client = net.connect({ port, host: '127.0.0.1' }, () => {
      client.end();
    });

    client.on('close', () => {
      closed += 1;
      if (closed === TOTAL_CONNECTIONS) {
        console.log('연결 종료 수:', closed);
        server.close();
      }
    });
  }
});
