/**
 * 예제 4.2.9 maxSockets 제한으로 큐잉되는 요청
 * 실행: node examples/part4/4-2/4-2-9-http-agent-maxsockets.js (예제 4.2.6 서버를 먼저 실행)
 */

const http = require('http');

const agent = new http.Agent({
  keepAlive: true,
  maxSockets: 2  // 최대 2개 연결만 허용
});

function makeRequest(id) {
  return new Promise((resolve) => {
    const start = Date.now();

    http.get('http://localhost:3000/slow', { agent }, (res) => {
      res.on('data', () => {});
      res.on('end', () => {
        const elapsed = Date.now() - start;
        console.log(`요청 ${id}: ${elapsed}ms`);
        resolve();
      });
    });
  });
}

// 5개 요청을 동시에 시작
// maxSockets=2이므로 한 번에 2개씩만 처리됨
(async () => {
  const promises = [];
  for (let i = 1; i <= 5; i++) {
    promises.push(makeRequest(i));
  }

  await Promise.all(promises);
  console.log('모든 요청 완료');
  agent.destroy();
})();
