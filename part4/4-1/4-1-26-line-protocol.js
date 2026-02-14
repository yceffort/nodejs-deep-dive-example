/**
 * 예제 4.1.26 Line-based 텍스트 프로토콜 서버
 * 실행: node examples/part4/4-1/4-1-26-line-protocol.js
 */

const net = require('net');

const server = net.createServer((socket) => {
  let buffer = '';

  socket.on('data', (data) => {
    buffer += data.toString();

    let newlineIndex;
    while ((newlineIndex = buffer.indexOf('\n')) !== -1) {
      const line = buffer.slice(0, newlineIndex).trim();
      buffer = buffer.slice(newlineIndex + 1);

      if (line.length === 0) continue;

      console.log('수신 명령:', line);

      // 간단한 명령 처리
      if (line === 'PING') {
        socket.write('PONG\n');
      } else if (line.startsWith('ECHO ')) {
        socket.write(line.slice(5) + '\n');
      } else if (line === 'QUIT') {
        socket.write('BYE\n');
        socket.end();
      } else {
        socket.write('ERROR unknown command\n');
      }
    }
  });

  socket.on('error', (err) => {
    console.error('소켓 에러:', err.message);
  });
});

server.listen(0, '127.0.0.1', () => {
  const { port } = server.address();
  console.log('텍스트 프로토콜 서버 시작:', port);

  const client = net.connect({ port, host: '127.0.0.1' }, () => {
    client.write('PING\n');
    client.write('ECHO hello world\n');
    client.write('QUIT\n');
  });

  const responses = [];
  client.on('data', (data) => {
    const lines = data.toString().split('\n').filter(Boolean);
    responses.push(...lines);
    console.log('응답:', lines);
  });

  client.on('end', () => {
    console.log('모든 응답:', responses);
    server.close();
  });
});
