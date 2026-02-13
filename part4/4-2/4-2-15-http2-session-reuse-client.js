/**
 * 예제 4.2.15 HTTP/2 세션 재사용 클라이언트
 * 실행: node examples/part4/4-2/4-2-15-http2-session-reuse-client.js (예제 4.2.14 서버를 먼저 실행)
 */

const http2 = require('http2');

// HTTP/2 클라이언트 세션
const session = http2.connect('http://localhost:8443');

session.on('connect', () => {
  console.log('HTTP/2 세션 연결됨');
});

// 여러 요청을 같은 세션에서 처리
function makeRequest(path) {
  const req = session.request({
    ':method': 'GET',
    ':path': path
  });

  req.on('response', (headers) => {
    console.log(`${path}: ${headers[':status']}`);
  });

  req.on('data', (chunk) => {
    console.log(`${path} 데이터:`, chunk.toString().trim());
  });

  req.on('end', () => {
    console.log(`${path} 완료`);
  });

  req.end();
}

makeRequest('/api/user');
makeRequest('/api/posts');
makeRequest('/api/comments');

// 10초 후 세션 종료
setTimeout(() => {
  session.close();
  console.log('세션 종료');
}, 10000);
