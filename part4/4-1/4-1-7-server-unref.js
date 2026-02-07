/**
 * 예제 4.1.7 `unref()`로 이벤트 루프 참조 해제
 * 실행: node examples/part4/4-1/4-1-7-server-unref.js
 */

const net = require('net');

const server = net.createServer();
server.listen(0, '127.0.0.1', () => {
  console.log('서버 시작');
  // 다른 작업이 없으면 프로세스가 종료된다
  server.unref();
});
