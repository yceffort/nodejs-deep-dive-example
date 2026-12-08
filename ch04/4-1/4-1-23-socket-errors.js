/**
 * 예제 4.1.23 소켓 에러 코드 처리 흐름
 * 실행: node examples/ch04/4-1/4-1-23-socket-errors.js
 */

import net from 'net';

const handleError = (label, err) => {
  switch (err.code) {
    case 'ECONNRESET':
      console.error(`[${label}] 연결이 리셋되었습니다 (상대방이 강제 종료)`);
      break;
    case 'EPIPE':
      console.error(`[${label}] 파이프가 깨졌습니다 (이미 닫힌 소켓에 쓰기 시도)`);
      break;
    case 'ETIMEDOUT':
      console.error(`[${label}] 연결 시간 초과`);
      break;
    case 'ECONNREFUSED':
      console.error(`[${label}] 연결 거부됨 (서버가 listen하고 있지 않음)`);
      break;
    default:
      console.error(`[${label}] 알 수 없는 에러:`, err.code);
  }
};

const server = net.createServer((socket) => {
  // 강제 종료로 ECONNRESET 유도
  socket.resetAndDestroy();
});

server.listen(0, '127.0.0.1', () => {
  const { port } = server.address();

  const resetClient = net.connect({ port, host: '127.0.0.1' }, () => {
    resetClient.write('hello\n');
  });

  resetClient.on('error', (err) => handleError('reset', err));

  resetClient.on('close', () => {
    server.close(() => {
      const refusedClient = net.connect({ port, host: '127.0.0.1' });
      refusedClient.on('error', (err) => handleError('refused', err));
    });
  });
});
