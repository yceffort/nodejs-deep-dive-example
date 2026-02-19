/**
 * 예제 6.1.2 이벤트 루프 블로킹 데모 - 측정 클라이언트
 *
 * 실행: node 6-1-2-blocking-measurement.js
 * 사전 조건: 6-1-1-blocking-server.js 가 실행 중이어야 한다.
 */
import http from 'node:http';

function get(path) {
  return new Promise((resolve) => {
    const start = performance.now();
    http.get(`http://localhost:3000${path}`, (res) => {
      res.resume();
      res.on('end', () => resolve((performance.now() - start).toFixed(0)));
    });
  });
}

const origin = performance.now();
const ts = () => (performance.now() - origin).toFixed(0).padStart(5);

console.log(`[${ts()}ms] /heavy 요청 전송`);

const heavyPromise = get('/heavy').then((t) => {
  console.log(`[${ts()}ms] /heavy 응답: ${t}ms 소요`);
});

for (let i = 1; i <= 6; i++) {
  setTimeout(async () => {
    console.log(`[${ts()}ms] /ping #${i} 전송`);
    const t = await get('/ping');
    console.log(`[${ts()}ms] /ping #${i} 응답: ${t}ms 소요`);
  }, i * 100);
}

await heavyPromise;
