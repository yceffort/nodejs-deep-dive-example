/**
 * 예제 4.1.2 `connect` 이벤트와 연결 실패 에러 흐름
 * 실행: node examples/part4/4-1/4-1-2-connect-errors.js
 */

const net = require('net');

const server = net.createServer((socket) => {
  // 간단한 응답 후 정상 종료
  socket.end('OK\n');
});

server.listen(0, '127.0.0.1', () => {
  const { port } = server.address();

  const client = net.connect({ port, host: '127.0.0.1' }, () => {
    // 3-Way Handshake가 완료되면 실행된다
    console.log('서버에 연결됨');
    client.end();
  });

  client.on('data', () => {});

  client.on('end', () => {
    client.destroy();
  });

  client.on('close', () => {
    // 서버를 닫아 연결 거부 상황을 만든다
    server.close(() => {
      const refused = net.connect({ port, host: '127.0.0.1' });
      const timeoutId = setTimeout(() => {
        console.error('연결 시간 초과 (서버가 응답하지 않음)');
        refused.destroy();
      }, 1000);

      const cleanup = () => {
        clearTimeout(timeoutId);
        refused.destroy();
      };

      refused.on('error', (err) => {
        if (err.code === 'ECONNREFUSED') {
          console.error('서버가 연결을 거부했습니다 (LISTEN 상태 아님)');
        } else if (err.code === 'ETIMEDOUT') {
          console.error('연결 시간 초과 (서버가 응답하지 않음)');
        } else {
          console.error('연결 실패:', err.code);
        }
        cleanup();
      });
    });
  });
});
