/**
 * 예제 4.2.5 Keep-Alive 타임아웃 조정 서버
 * 실행: node examples/part4/4-2/4-2-5-keep-alive-timeout-server.js
 */

import http from 'http';

const server = http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/plain' });
  res.end('OK\n');
});

// Keep-Alive 타임아웃 설정
server.keepAliveTimeout = 5000;  // 5초 (기본값: 5000ms)
server.keepAliveTimeoutBuffer = 1000;  // 내부 소켓 타임아웃은 6초
server.headersTimeout = 6000;    // 헤더 타임아웃 (keepAliveTimeout보다 길어야 함)

server.on('connection', (socket) => {
  const connId = `${socket.remoteAddress}:${socket.remotePort}`;
  console.log(`[연결 생성] ${connId}`);

  socket.on('close', () => {
    console.log(`[연결 종료] ${connId} - 5초간 요청 없음`);
  });
});

server.listen(3000, () => {
  console.log('서버 시작. Keep-Alive 타임아웃: 5초');
});
