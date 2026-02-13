/**
 * 예제 4.2.4 Keep-Alive를 확인하는 HTTP/1.1 클라이언트
 * 실행: node examples/part4/4-2/4-2-4-http11-keep-alive-client.js (예제 4.2.3 서버를 먼저 실행)
 */

const http = require('http');

// HTTP Agent를 사용하여 연결 재사용
const agent = new http.Agent({
  keepAlive: true,
  maxSockets: 1  // 한 번에 하나의 연결만 사용
});

function makeRequest(path) {
  return new Promise((resolve, reject) => {
    const start = Date.now();

    http.get(`http://localhost:3000${path}`, { agent }, (res) => {
      const socket = res.socket;
      const socketInfo = socket ? `${socket.remoteAddress}:${socket.remotePort}` : 'unknown';
      let data = '';
      res.on('data', (chunk) => { data += chunk; });
      res.on('end', () => {
        const elapsed = Date.now() - start;
        resolve({ path, elapsed, socket: socketInfo });
      });
    }).on('error', reject);
  });
}

// 순차적으로 5개 요청
(async () => {
  for (let i = 1; i <= 5; i++) {
    const result = await makeRequest(`/request-${i}`);
    console.log(`요청 ${i}: ${result.elapsed}ms, 소켓: ${result.socket}`);
    await new Promise(resolve => setTimeout(resolve, 100));
  }

  console.log('\n모든 요청이 같은 소켓을 재사용했는지 확인');
  agent.destroy();  // 연결 정리
})();
