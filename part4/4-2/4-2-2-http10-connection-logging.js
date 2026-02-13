/**
 * 예제 4.2.2 Node.js에서 HTTP/1.0 연결 종료 재현
 * 실행: node examples/part4/4-2/4-2-2-http10-connection-logging.js
 */

const http = require('http');

const server = http.createServer((req, res) => {
  const start = Date.now();

  // Connection 헤더 확인
  const connectionHeader = req.headers.connection || 'keep-alive';
  console.log(`요청: ${req.url}, Connection: ${connectionHeader}`);

  // HTTP/1.0 동작: 명시적으로 연결 종료
  res.setHeader('Connection', 'close');

  // 약간의 지연 시뮬레이션
  setTimeout(() => {
    res.writeHead(200, { 'Content-Type': 'text/plain' });
    res.end(`HTTP/1.0 스타일 응답 (${Date.now() - start}ms)\n`);
  }, 10);
});

server.on('connection', (socket) => {
  console.log('새 TCP 연결 생성');

  socket.on('close', () => {
    console.log('TCP 연결 종료');
  });
});

server.listen(0, '127.0.0.1', () => {
  const { port } = server.address();
  const total = 3;
  let count = 0;

  const sendNext = () => {
    if (count >= total) {
      server.close();
      return;
    }

    const req = http.get({
      host: '127.0.0.1',
      port,
      path: '/',
      agent: false,
      headers: { Connection: 'close' }
    }, (res) => {
      res.on('data', () => {});
      res.on('end', () => {
        count += 1;
        setTimeout(sendNext, 50);
      });
    });

    req.on('error', (err) => {
      console.error('요청 실패:', err.message);
      server.close();
    });
  };

  sendNext();
});
