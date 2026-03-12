/**
 * 예제 7.5.2.3 종료 중 응답에 Connection: close 헤더를 추가하는 패턴
 * 실행: node examples/part7/7-5/7-5-3-connection-close.js
 *
 * 1) curl -H "Connection: keep-alive" http://localhost:3000 (연결 유지)
 * 2) kill -TERM <PID>
 * 3) 같은 연결에서 다음 요청 → Connection: close 헤더를 받고 클라이언트가 연결 종료
 */

import http from 'node:http';

let isShuttingDown = false;

const server = http.createServer((req, res) => {
  if (isShuttingDown) {
    res.setHeader('Connection', 'close');
  }
  res.end('OK\n');
});

server.listen(3000, () => {
  console.log(`PID: ${process.pid} — http://localhost:3000`);
});

process.on('SIGTERM', () => {
  isShuttingDown = true;

  server.close(() => {
    console.log('[close] 모든 연결 종료');
    process.exit(0);
  });
});
