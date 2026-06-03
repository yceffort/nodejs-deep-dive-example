/**
 * 예제 4.1.4 `socket.end()`와 `socket.destroy()` 종료 차이
 * 실행: node examples/part4/4-1/4-1-4-end-vs-destroy.js
 */

import net from 'net';

const server = net.createServer((socket) => {
  socket.on('data', (data) => {
    const message = data.toString().trim();
    if (message === 'quit') {
      // 정상 종료: 남은 데이터를 모두 전송한 후 FIN 전송
      socket.end('Goodbye!\n');
    } else if (message === 'abort') {
      // 강제 종료: 미전송 데이터를 버리고 즉시 소켓을 닫는다(RST는 보장되지 않음)
      socket.destroy();
    } else {
      socket.write(`Echo: ${message}\n`);
    }
  });
});

server.listen(0, '127.0.0.1', () => {
  const { port } = server.address();

  const graceful = net.connect({ port, host: '127.0.0.1' }, () => {
    // 정상 종료 경로
    graceful.write('quit\n');
  });

  graceful.on('data', (data) => {
    console.log('정상 종료 응답:', data.toString().trim());
  });

  graceful.on('close', () => {
    const abort = net.connect({ port, host: '127.0.0.1' }, () => {
      // 강제 종료 경로
      abort.write('abort\n');
    });

    abort.on('error', (err) => {
      if (err.code !== 'ECONNRESET') {
        console.error('연결 오류:', err.code);
      }
    });

    abort.on('close', () => {
      server.close();
    });
  });
});
