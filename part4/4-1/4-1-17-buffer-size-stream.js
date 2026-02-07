/**
 * 예제 4.1.17 `socket.bufferSize` 변화와 백프레셔 처리
 * 실행: node examples/part4/4-1/4-1-17-buffer-size-stream.js
 */

const net = require('net');
const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, 'large-file.dat');
fs.writeFileSync(filePath, Buffer.alloc(512 * 1024, 'a'));

const server = net.createServer((socket) => {
  const stream = fs.createReadStream(filePath);

  stream.on('data', (chunk) => {
    const canWrite = socket.write(chunk);
    console.log(`버퍼 크기: ${socket.bufferSize}바이트`);

    if (!canWrite) {
      console.log('버퍼 가득 찼음, 스트림 일시 정지');
      stream.pause();

      socket.once('drain', () => {
        console.log('버퍼 비워짐, 스트림 재개');
        stream.resume();
      });
    }
  });

  stream.on('end', () => {
    socket.end();
  });

  stream.on('error', () => {
    socket.destroy();
  });

  socket.on('close', () => {
    if (fs.existsSync(filePath)) {
      fs.unlinkSync(filePath);
    }
    server.close();
  });
});

server.listen(0, '127.0.0.1', () => {
  const { port } = server.address();
  const client = net.connect({ port, host: '127.0.0.1' });

  client.on('data', () => {});

  client.on('end', () => {
    client.destroy();
  });
});
