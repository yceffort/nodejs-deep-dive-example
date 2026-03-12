/**
 * 예제 7.5.2.1 활성 연결이 server.close() 콜백을 지연시키는 상황
 * 실행: node examples/part7/7-5/7-5-1-server-close-active.js
 *
 * 1) curl http://localhost:3000/slow &
 * 2) kill -TERM <PID>
 *
 * /slow 요청이 처리 중이면 server.close() 콜백이 15초 후에야 호출된다.
 */

import http from 'node:http';

const server = http.createServer((req, res) => {
  if (req.url === '/slow') {
    // 15초 걸리는 작업 시뮬레이션
    setTimeout(() => res.end('완료\n'), 15_000);
    return;
  }
  res.end('OK\n');
});

server.listen(3000, () => {
  console.log(`PID: ${process.pid} — http://localhost:3000`);
  console.log('1) curl http://localhost:3000/slow &');
  console.log('2) kill -TERM <PID>');
});

process.on('SIGTERM', () => {
  const start = Date.now();
  console.log('[SIGTERM] server.close() 호출');

  server.close(() => {
    const elapsed = Date.now() - start;
    console.log(`[close] 콜백 실행 — ${elapsed}ms 후`);
    process.exit(0);
  });
});
