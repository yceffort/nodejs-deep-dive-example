/**
 * 예제 4.2.10 HTTP/2 바이너리 프레이밍 데모 서버
 * 실행: node examples/part4/4-2/4-2-10-http2-binary-framing-server.js
 */

const http2 = require('http2');

// 학습용 h2c 서버 (브라우저 환경에서는 TLS 사용이 일반적)
const server = http2.createServer();

server.on('stream', (stream, headers) => {
  console.log('\n수신한 헤더:');
  console.log(headers);

  // HEADERS 프레임으로 응답 헤더 전송
  stream.respond({
    ':status': 200,
    'content-type': 'text/plain'
  });

  // DATA 프레임으로 본문 전송
  stream.end('HTTP/2 바이너리 프레이밍\n');
});

server.on('session', (session) => {
  console.log('HTTP/2 세션 생성');

  // 세션 프레임 모니터링
  session.on('frameError', (type, code, id) => {
    console.log(`프레임 에러: type=${type}, code=${code}, stream=${id}`);
  });
});

server.listen(8443, () => {
  console.log('HTTP/2 서버 시작: http://localhost:8443');
});
