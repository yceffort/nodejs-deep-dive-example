/**
 * 예제 7.5.5.1 프로덕션 레벨 Graceful Shutdown 전체 구현
 * 실행: node examples/part7/7-5/7-5-6-production-shutdown.js
 *
 * 테스트 방법:
 *   1) curl http://localhost:3000/health  → 200 ok
 *   2) kill -TERM <PID>
 *   3) curl http://localhost:3000/health  → 503 shutting down (종료 중일 때)
 *
 * 7.4장과 7.5장의 모든 개념을 하나의 코드로 통합한 예제.
 */

import http from 'node:http';

// ── 외부 리소스 (실제 환경에서는 pg.Pool, ioredis 등) ──
const pool = {
  end() {
    console.log('[pool] 커넥션 풀 정리 중...');
    return new Promise((resolve) => setTimeout(resolve, 500));
  },
};
const redis = {
  quit() {
    console.log('[redis] 연결 종료 중...');
    return new Promise((resolve) => setTimeout(resolve, 300));
  },
};

// ── HTTP 서버 ──
let isShuttingDown = false;

const server = http.createServer((req, res) => {
  if (isShuttingDown) {
    res.setHeader('Connection', 'close');
  }

  if (req.url === '/health') {
    const status = isShuttingDown ? 503 : 200;
    res.writeHead(status);
    return res.end(isShuttingDown ? 'shutting down' : 'ok');
  }

  if (req.url === '/slow') {
    setTimeout(() => res.end('완료\n'), 15_000);
    return;
  }

  res.end('OK\n');
});

server.listen(3000, () => {
  console.log(`PID: ${process.pid} — http://localhost:3000`);
});

// ── Graceful Shutdown ──
const GRACE_MS = 8_000;

function shutdown(exitCode = 0) {
  if (isShuttingDown) return;
  isShuttingDown = true;
  console.log('[shutdown] 종료 시작');

  // 강제 종료 타이머
  const forceTimer = setTimeout(() => {
    console.error('[shutdown] 타임아웃 — 강제 종료');
    process.exit(1);
  }, GRACE_MS);
  forceTimer.unref();

  // 활성 연결 강제 종료 타이머
  const connTimer = setTimeout(() => {
    console.log('[shutdown] 활성 연결 강제 종료');
    server.closeAllConnections();
  }, GRACE_MS - 1_000);
  connTimer.unref();

  server.close(async () => {
    try {
      const results = await Promise.allSettled([
        pool.end(),
        redis.quit(),
      ]);
      for (const r of results) {
        if (r.status === 'rejected') {
          console.error('[cleanup] 정리 실패:', r.reason);
        }
      }
      console.log('[cleanup] 리소스 정리 완료');
    } catch (err) {
      console.error('[cleanup] 예기치 못한 에러:', err);
    }
    process.exit(exitCode);
  });
}

process.on('SIGTERM', () => shutdown(0));
process.on('SIGINT', () => shutdown(0));
