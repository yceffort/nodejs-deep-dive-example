/**
 * 예제 4.2.6 느린 요청이 빠른 요청을 막는 데모 서버
 * 실행: node examples/part4/4-2/4-2-6-hol-blocking-server.js
 */

const http = require('http');

const server = http.createServer((req, res) => {
  const url = req.url;

  if (url === '/slow') {
    // 느린 응답: 3초 지연
    setTimeout(() => {
      res.writeHead(200, { 'Content-Type': 'text/plain' });
      res.end('느린 응답 (3초 지연)\n');
    }, 3000);
  } else if (url === '/fast') {
    // 빠른 응답: 즉시
    res.writeHead(200, { 'Content-Type': 'text/plain' });
    res.end('빠른 응답 (즉시)\n');
  } else {
    res.writeHead(404);
    res.end('Not Found\n');
  }
});

server.listen(3000, () => {
  console.log('Head-of-Line Blocking 데모 서버 시작');
});
