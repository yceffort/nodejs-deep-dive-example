/**
 * 예제 4.2.12 HTTP/2 서버 푸시 데모 서버
 * 실행: node examples/part4/4-2/4-2-12-http2-server-push-server.js
 */

const http2 = require('http2');

const server = http2.createServer();

server.on('stream', (stream, headers) => {
  const path = headers[':path'];

  if (path === '/') {
    // HTML 요청 시 CSS를 서버 푸시
    stream.pushStream({ ':path': '/style.css' }, (err, pushStream) => {
      if (err) {
        console.error('푸시 실패:', err);
        return;
      }

      console.log('서버 푸시: /style.css');
      pushStream.respond({ ':status': 200, 'content-type': 'text/css' });
      pushStream.end('body { margin: 0; }');
    });

    // HTML 응답
    stream.respond({ ':status': 200, 'content-type': 'text/html' });
    stream.end(`
      <!DOCTYPE html>
      <html>
        <head>
          <link rel="stylesheet" href="/style.css">
        </head>
        <body>
          <h1>서버 푸시 데모</h1>
          <p>CSS가 미리 푸시되었습니다.</p>
        </body>
      </html>
    `);
  } else {
    stream.respond({ ':status': 404 });
    stream.end('Not Found');
  }
});

server.listen(8443, () => {
  console.log('서버 푸시 데모 서버: http://localhost:8443');
});
