/**
 * 예제 3.3.1 Node.js에서의 `Readable` `Writable` `Transform` 예시
 * 실행: node examples/part3/3-3/3-3-extra-stream-types.js
 */

import { Readable, Writable, Transform } from 'node:stream';

// Readable: 데이터 생산
const readable = Readable.from(['hello', 'world']);

// Writable: 데이터 소비
const writable = new Writable({
  write(chunk, encoding, callback) {
    console.log(chunk.toString());
    callback();
  }
});

// Transform: 데이터 변환
const transform = new Transform({
  transform(chunk, encoding, callback) {
    callback(null, chunk.toString().toUpperCase());
  }
});
