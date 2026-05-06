/**
 * 예제 4.1.16 `_handle`로 송수신 버퍼 크기 조정
 * 실행: node examples/part4/4-1/4-1-16-buffer-size-handle.js
 */

import net from 'net';

const server = net.createServer((socket) => {
  // 버퍼 크기 확인
  console.log('쓰기 대기 바이트:', socket.writableLength);
  console.log('읽기 대기 바이트:', socket.readableLength);

  // 내부 API (권장하지 않음)
  if (socket._handle?.setRecvBufferSize && socket._handle?.setSendBufferSize) {
    socket._handle.setRecvBufferSize(128 * 1024); // 128KB
    socket._handle.setSendBufferSize(128 * 1024);
  } else {
    console.log('버퍼 크기 조정 API를 지원하지 않는 환경');
  }
});

server.listen(0, '127.0.0.1', () => {
  const { port } = server.address();
  const client = net.connect({ port, host: '127.0.0.1' }, () => {
    client.end();
  });

  client.on('close', () => {
    server.close();
  });
});
