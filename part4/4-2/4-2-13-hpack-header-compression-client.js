/**
 * 예제 4.2.13 HPACK 헤더 압축을 관찰하는 클라이언트
 * 실행: node examples/part4/4-2/4-2-13-hpack-header-compression-client.js (예제 4.2.10 서버를 먼저 실행)
 */

const http2 = require('http2');

const client = http2.connect('http://localhost:8443');

// 같은 헤더를 가진 여러 요청
const commonHeaders = {
  ':method': 'GET',
  'user-agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7)',
  'accept': 'text/html,application/xhtml+xml',
  'accept-language': 'ko-KR,ko;q=0.9,en;q=0.8',
  'cache-control': 'max-age=0'
};

for (let i = 1; i <= 3; i++) {
  const req = client.request({
    ...commonHeaders,
    ':path': `/page${i}`
  });

  console.log(`요청 ${i}: 스트림 ID ${req.id}`);
  // 두 번째, 세 번째 요청은 헤더가 압축되어 크기가 작아짐

  req.on('response', (headers) => {
    console.log(`응답 ${i}:`, headers[':status']);
  });

  req.on('data', () => {});
  req.on('end', () => {});
  req.end();
}

setTimeout(() => client.close(), 2000);
