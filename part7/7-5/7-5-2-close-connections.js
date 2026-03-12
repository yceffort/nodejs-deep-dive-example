/**
 * 예제 7.5.2.2 closeAllConnections()을 타임아웃 안전장치로 사용하는 패턴
 * 실행: node examples/part7/7-5/7-5-2-close-connections.js
 *
 * 1) curl http://localhost:3000/slow &
 * 2) kill -TERM <PID>
 *
 * 8초 안에 활성 요청이 끝나면 정상 종료, 넘기면 closeAllConnections()으로 강제 종료.
 */

import http from 'node:http';

const server = http.createServer((req, res) => {
  if (req.url === '/slow') {
    setTimeout(() => res.end('완료\n'), 15_000);
    return;
  }
  res.end('OK\n');
});

server.listen(3000, () => {
  console.log(`PID: ${process.pid} — http://localhost:3000`);
});

process.on('SIGTERM', () => {
  console.log('[SIGTERM] 종료 시작');

  // 1단계: 새 연결 거부 + 유휴 연결 정리 (자동)
  server.close(() => {
    console.log('[close] 모든 연결 종료 — 정상 종료');
    process.exit(0);
  });

  // 2단계: 타임아웃 후 남은 활성 연결 강제 종료
  const forceTimer = setTimeout(() => {
    console.log('[timeout] 활성 연결 강제 종료');
    server.closeAllConnections();
  }, 8_000);
  forceTimer.unref(); // 정상 종료 시 타이머가 프로세스를 붙잡지 않도록 (7.4.3.3)
});
