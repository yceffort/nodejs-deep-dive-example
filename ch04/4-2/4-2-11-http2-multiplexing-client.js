/**
 * 예제 4.2.11 HTTP/2 멀티플렉싱 클라이언트
 * 실행: node examples/ch04/4-2/4-2-11-http2-multiplexing-client.js (예제 4.2.10 서버를 먼저 실행)
 */

import http2 from 'http2';

const client = http2.connect('http://localhost:8443');

client.on('error', (err) => console.error(err));

// 여러 요청을 동시에 시작
const requests = [
  { path: '/resource1', priority: { weight: 256 } },  // 높은 우선순위
  { path: '/resource2', priority: { weight: 128 } },
  { path: '/resource3', priority: { weight: 64 } }   // 낮은 우선순위
];

requests.forEach(({ path, priority }, index) => {
  const req = client.request({
    ':path': path,
    ':method': 'GET'
  }, priority);

  console.log(`요청 ${index + 1} 시작: ${path}, 스트림 ID: ${req.id}`);

  req.on('response', (headers) => {
    console.log(`응답 ${index + 1} 헤더:`, headers[':status']);
  });

  let data = '';
  req.on('data', (chunk) => { data += chunk; });
  req.on('end', () => {
    console.log(`응답 ${index + 1} 완료: ${Buffer.byteLength(data)}바이트`);
  });

  req.end();
});

// 5초 후 종료
setTimeout(() => {
  client.close();
}, 5000);
