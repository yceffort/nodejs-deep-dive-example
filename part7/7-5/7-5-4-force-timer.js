/**
 * 예제 7.5.3.1 강제 종료 타이머와 리소스 정리를 결합한 패턴
 * 실행: node examples/part7/7-5/7-5-4-force-timer.js
 *
 * 1) curl http://localhost:3000/slow &
 * 2) kill -TERM <PID>
 *
 * 정리가 GRACE_MS 안에 끝나면 정상 종료(코드 0),
 * 넘기면 강제 종료(코드 1).
 */

import http from 'node:http';

const GRACE_MS = 8_000; // Docker 10초 유예 − 2초 여유

// 가상의 외부 리소스 (실제 환경에서는 DB 풀, Redis 등)
const fakePool = {
  end() {
    return new Promise((resolve) => {
      console.log('[pool] 커넥션 풀 정리 중...');
      setTimeout(resolve, 500);
    });
  },
};

const fakeRedis = {
  quit() {
    return new Promise((resolve) => {
      console.log('[redis] 연결 종료 중...');
      setTimeout(resolve, 300);
    });
  },
};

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

let isShuttingDown = false;

function shutdown(exitCode = 0) {
  if (isShuttingDown) return;
  isShuttingDown = true;

  console.log('[shutdown] 종료 시작');

  // 강제 종료 타이머: SIGKILL 전에 자체 종료
  const forceTimer = setTimeout(() => {
    console.error('[force] 정리 타임아웃 — 강제 종료');
    process.exit(1);
  }, GRACE_MS);
  forceTimer.unref(); // 정리가 먼저 끝나면 타이머가 프로세스를 붙잡지 않도록

  // 정리 작업 (비동기)
  server.close(async () => {
    try {
      await Promise.allSettled([
        fakePool.end(),
        fakeRedis.quit(),
      ]);
      console.log('[cleanup] 리소스 정리 완료');
    } catch (err) {
      console.error('[cleanup] 정리 중 에러:', err);
    }
    process.exit(exitCode);
  });

  // 타임아웃 후 남은 활성 연결 강제 종료
  const connTimer = setTimeout(() => {
    console.log('[timeout] 활성 연결 강제 종료');
    server.closeAllConnections();
  }, GRACE_MS - 1_000);
  connTimer.unref();
}

process.on('SIGTERM', () => shutdown(0));
process.on('SIGINT', () => shutdown(0));
