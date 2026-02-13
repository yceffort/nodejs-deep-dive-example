/**
 * 예제 4.2.3 HTTP/1.1 기본 Keep-Alive 서버 로그
 * 실행: node examples/part4/4-2/4-2-3-http11-keep-alive-server.js
 */

const http = require('http');

const server = http.createServer((req, res) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
  console.log('Connection 헤더:', req.headers.connection || '(기본값: keep-alive)');

  // HTTP/1.1 기본 동작: 연결 유지
  // Connection: close를 명시하지 않는 한 연결이 살아있음
  res.writeHead(200, { 'Content-Type': 'text/plain' });
  res.end('HTTP/1.1 Keep-Alive 응답\n');
});

server.on('connection', (socket) => {
  const connId = `${socket.remoteAddress}:${socket.remotePort}`;
  console.log(`\n[TCP 연결 생성] ${connId}`);

  socket.on('close', () => {
    console.log(`[TCP 연결 종료] ${connId}\n`);
  });
});

server.listen(3000, () => {
  console.log('HTTP/1.1 서버 시작: http://localhost:3000');
});
