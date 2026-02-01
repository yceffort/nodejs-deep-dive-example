/**
 * 예제 3.45 복사 최소화 패턴
 * 실행: node examples/part3/3-2/3-2-45-copy-minimization.js
 */

const net = require('net');

// 나쁜 예: 불필요한 복사
function sendDataBad(socket, data) {
  // Buffer.from()은 새 버퍼를 생성하고 복사함
  const copy = Buffer.from(data);
  socket.write(copy);
}

// 좋은 예: 이미 Buffer라면 그대로 사용
function sendDataGood(socket, data) {
  // Buffer인지 확인하고 필요할 때만 변환
  const buf = Buffer.isBuffer(data) ? data : Buffer.from(data);
  socket.write(buf);
}
