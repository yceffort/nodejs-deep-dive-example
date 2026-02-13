/**
 * 예제 4.2.7 단일 연결에서 발생하는 Head-of-Line Blocking 클라이언트
 * 실행: node examples/part4/4-2/4-2-7-hol-blocking-client.js (예제 4.2.6 서버를 먼저 실행)
 */

const http = require('http');

const agent = new http.Agent({
  keepAlive: true,
  maxSockets: 1  // 한 번에 하나의 연결만 사용
});

const startTime = Date.now();

function makeRequest(path, label) {
  const reqStart = Date.now();

  http.get(`http://localhost:3000${path}`, { agent }, (res) => {
    let data = '';
    res.on('data', (chunk) => { data += chunk; });
    res.on('end', () => {
      const elapsed = Date.now() - reqStart;
      const total = Date.now() - startTime;
      console.log(`${label}: ${elapsed}ms (전체: ${total}ms)`);
    });
  }).on('error', (err) => {
    console.error(`${label} 실패:`, err.message);
  });
}

// 순서: /slow → /fast
// /fast가 즉시 처리될 수 있어도, /slow가 끝날 때까지 대기해야 함
makeRequest('/slow', '느린 요청');

// 100ms 후에 빠른 요청을 보냄
setTimeout(() => {
  makeRequest('/fast', '빠른 요청');
}, 100);
