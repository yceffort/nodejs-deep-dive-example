/**
 * 예제 4.1.8 `net.Socket`의 Duplex Stream 파이프 처리
 * 실행: node examples/part4/4-1/4-1-8-socket-duplex-pipe.js
 */

import net from 'net';
import fs from 'fs';
import path from 'path';

const dataPath = path.join(import.meta.dirname, 'data.txt');
const receivedPath = path.join(import.meta.dirname, 'received.txt');
const clientReceivedPath = path.join(import.meta.dirname, 'client-received.txt');

fs.writeFileSync(dataPath, 'Server -> Client\n');

let pending = 2;
const finish = (server) => {
  pending -= 1;
  if (pending !== 0) {
    return;
  }

  server.close(() => {
    fs.unlinkSync(dataPath);
    fs.unlinkSync(receivedPath);
    fs.unlinkSync(clientReceivedPath);
  });
};

const server = net.createServer((socket) => {
  // 서버 -> 클라이언트 스트림
  const fileStream = fs.createReadStream(dataPath);
  fileStream.pipe(socket);

  socket.on('error', (err) => {
    if (err.code !== 'EPIPE') {
      console.error('소켓 에러:', err.code);
    }
  });

  socket.on('close', () => {
    fileStream.destroy();
  });

  // 클라이언트 -> 서버 스트림
  const writeStream = fs.createWriteStream(receivedPath);
  socket.pipe(writeStream);
  writeStream.on('close', () => finish(server));
});

server.listen(0, '127.0.0.1', () => {
  const { port } = server.address();
  const client = net.connect({ port, host: '127.0.0.1' }, () => {
    // 클라이언트 -> 서버 데이터 전송
    client.write('Client -> Server\n');
    client.end();
  });

  const clientOut = fs.createWriteStream(clientReceivedPath);
  client.pipe(clientOut);
  clientOut.on('close', () => finish(server));
});
