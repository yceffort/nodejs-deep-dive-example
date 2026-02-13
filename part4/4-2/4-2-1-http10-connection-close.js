/**
 * 예제 4.2.1 HTTP/1.0 스타일 연결 종료 흐름
 * 실행: node examples/part4/4-2/4-2-1-http10-connection-close.js
 */

const http = require('http');

const server = http.createServer((req, res) => {
  // HTTP/1.0 동작을 시뮬레이션: 응답 후 연결 즉시 종료
  res.setHeader('Connection', 'close');
  res.writeHead(200, { 'Content-Type': 'text/plain' });
  res.end('HTTP/1.0 스타일 응답\n');
});

server.listen(0, '127.0.0.1', () => {
  const { port } = server.address();
  const total = 5;
  let count = 0;

  const sendNext = () => {
    if (count >= total) {
      server.close();
      return;
    }

    const startTime = Date.now();
    const req = http.get({
      host: '127.0.0.1',
      port,
      path: '/',
      agent: false,
      headers: { Connection: 'close' }
    }, (res) => {
      res.on('data', () => {});
      res.on('end', () => {
        const elapsed = Date.now() - startTime;
        console.log(`요청 ${count + 1}: ${elapsed}ms`);
        count += 1;
        setTimeout(sendNext, 50);
      });
    });

    req.on('error', (err) => {
      console.error(`요청 ${count + 1} 실패:`, err.message);
      server.close();
    });
  };

  sendNext();
});
