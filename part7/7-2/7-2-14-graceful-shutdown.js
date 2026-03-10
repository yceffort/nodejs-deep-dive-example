/**
 * 예제 7.46 에러 직후 종료 시퀀스
 *
 * 동기적 로깅 → 새 연결 거부 → 유예 시간 후 강제 종료의
 * 세 단계 종료 시퀀스를 HTTP 서버에 적용한다.
 *
 * 실행: node examples/part7/7-2/7-2-14-graceful-shutdown.js
 */
import { createServer } from 'node:http';
import { writeFileSync } from 'node:fs';

const server = createServer((req, res) => {
  setTimeout(() => res.end('OK\n'), 1000);
});

server.listen(0, () => {
  console.log(`서버 시작 (port: ${server.address().port})`);
});

let isShuttingDown = false;

function gracefulShutdown(err, origin) {
  if (isShuttingDown) return; // 종료 시퀀스 중복 실행 방지
  isShuttingDown = true;

  // 1단계: 동기적 로깅 (reason이 Error 객체가 아닐 수 있으므로 방어)
  writeFileSync(2, `[${origin}] ${err?.stack ?? String(err)}\n`);

  // 2단계: 새 연결 거부, 기존 연결은 마무리 허용
  server.close(() => {
    console.log('서버 종료 — 프로세스 종료');
    process.exit(1);
  });

  // 3단계: 유예 시간 초과 시 강제 종료
  const SHUTDOWN_TIMEOUT = 3000;
  const timer = setTimeout(() => {
    console.error('유예 시간 초과 — 강제 종료');
    process.exit(1);
  }, SHUTDOWN_TIMEOUT);
  timer.unref(); // 타이머가 프로세스를 붙잡지 않도록
}

process.on('uncaughtException', (err, origin) => gracefulShutdown(err, origin));
process.on('unhandledRejection', (reason) => gracefulShutdown(reason, 'unhandledRejection'));

setTimeout(() => {
  throw new Error('서버 내부 에러');
}, 500);
