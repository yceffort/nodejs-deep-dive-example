/**
 * 예제 4.5.2 upgrade 이벤트로 WebSocket 핸드셰이크 직접 구현
 * 실행: node examples/part4/4-5/4-5-2-upgrade-handshake.js
 */

const http = require('http');
const crypto = require('crypto');

const MAGIC_STRING = '258EAFA5-E914-47DA-95CA-C5AB0DC85B11';

const server = http.createServer((req, res) => {
  res.writeHead(200);
  res.end('HTTP 서버 동작 중');
});

server.on('upgrade', (req, socket, head) => {
  // Sec-WebSocket-Key 헤더에서 클라이언트 키 추출
  const clientKey = req.headers['sec-websocket-key'];
  if (!clientKey) {
    socket.destroy();
    return;
  }

  // Sec-WebSocket-Accept 계산
  const acceptKey = crypto
    .createHash('sha1')
    .update(clientKey + MAGIC_STRING)
    .digest('base64');

  // 101 Switching Protocols 응답 전송
  socket.write(
    'HTTP/1.1 101 Switching Protocols\r\n' +
    'Upgrade: websocket\r\n' +
    'Connection: Upgrade\r\n' +
    `Sec-WebSocket-Accept: ${acceptKey}\r\n` +
    '\r\n'
  );

  console.log('WebSocket 핸드셰이크 완료');

  // 이후 socket으로 WebSocket 프레임을 직접 파싱해야 한다
  socket.on('data', (buffer) => {
    // 4.5.3에서 다룰 프레임 파싱 로직이 필요한 위치
    console.log(`수신 데이터: ${buffer.length} 바이트`);
  });

  socket.on('close', () => {
    console.log('연결 종료');
  });
});

server.listen(8080, () => {
  console.log('서버 시작: http://localhost:8080');
});
