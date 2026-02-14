/**
 * 예제 4.5.1 Sec-WebSocket-Accept 계산
 * 실행: node examples/part4/4-5/4-5-1-sec-websocket-accept.js
 */

const crypto = require('crypto');

const MAGIC_STRING = '258EAFA5-E914-47DA-95CA-C5AB0DC85B11';

function computeAcceptKey(clientKey) {
  return crypto
    .createHash('sha1')
    .update(clientKey + MAGIC_STRING)
    .digest('base64');
}

// RFC 6455 명세의 예시 값으로 검증
const clientKey = 'dGhlIHNhbXBsZSBub25jZQ==';
const acceptKey = computeAcceptKey(clientKey);

console.log(`Sec-WebSocket-Key:    ${clientKey}`);
console.log(`Sec-WebSocket-Accept: ${acceptKey}`);
// 출력: s3pPLMBiTxaQ9kYGzzhZRbK+xOo=
