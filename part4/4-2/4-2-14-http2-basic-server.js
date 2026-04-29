/**
 * 예제 4.2.14 http2 모듈 기본 서버
 * 실행: node examples/part4/4-2/4-2-14-http2-basic-server.js
 */

import http2 from 'http2';

// HTTP/2 서버 생성 (학습용 h2c, 브라우저 대상 프로덕션용 아님)
const server = http2.createServer();

server.on('stream', (stream, headers) => {
  const method = headers[':method'];
  const path = headers[':path'];

  console.log(`${method} ${path}`);

  // 스트림은 Duplex이므로 읽기/쓰기 모두 가능
  if (method === 'POST') {
    let body = '';
    stream.on('data', (chunk) => { body += chunk; });
    stream.on('end', () => {
      stream.respond({ ':status': 200, 'content-type': 'application/json' });
      stream.end(JSON.stringify({ received: body.length }));
    });
  } else {
    stream.respond({ ':status': 200, 'content-type': 'text/plain' });
    stream.end('HTTP/2 Response\n');
  }
});

server.on('session', (session) => {
  // HTTP/2 세션 설정
  session.setTimeout(60000, () => {
    console.log('세션 타임아웃');
    session.close();
  });
});

server.listen(8443);
