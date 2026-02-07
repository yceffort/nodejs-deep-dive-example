/**
 * 예제 4.1.12 Nagle 알고리즘 기본 동작 관찰
 * 실행: node examples/part4/4-1/4-1-12-nagle-default.js
 */

const net = require('net');

const server = net.createServer((socket) => {
  let lastTime = Date.now();

  socket.on('data', (data) => {
    const now = Date.now();
    console.log(`수신: ${data.toString().trim()}, 간격: ${now - lastTime}ms`);
    lastTime = now;
  });
});

server.listen(0, '127.0.0.1', () => {
  const { port } = server.address();
  const client = net.connect({ port, host: '127.0.0.1' }, () => {
    let count = 0;
    const timer = setInterval(() => {
      count += 1;
      client.write(`msg${count}\n`);
      if (count >= 10) {
        clearInterval(timer);
        client.end();
      }
    }, 10);
  });

  client.on('end', () => {
    server.close();
  });
});
