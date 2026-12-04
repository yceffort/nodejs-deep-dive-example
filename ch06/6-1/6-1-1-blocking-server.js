/**
 * 예제 6.1.1 이벤트 루프 블로킹 데모 - 서버
 *
 * 실행: node 6-1-1-blocking-server.js
 * 별도 터미널에서 6-1-2-blocking-measurement.js 를 실행하여 영향을 확인한다.
 */
import http from 'node:http';

function fibonacci(n) {
  if (n <= 1) return n;
  return fibonacci(n - 1) + fibonacci(n - 2);
}

const server = http.createServer((req, res) => {
  if (req.url === '/heavy') {
    const start = performance.now();
    fibonacci(45);
    const elapsed = (performance.now() - start).toFixed(0);
    res.end(`heavy: ${elapsed}ms`);
    return;
  }
  res.end('pong');
});

server.listen(3000, () => {
  console.log('서버 시작: http://localhost:3000');
});
