/**
 * 예제 3.3.24 스트림 버퍼 모니터링
 * 실행: node examples/part3/3-3/3-3-24-monitor-stream.js
 */

import { Transform } from 'node:stream';
import { createReadStream, createWriteStream, writeFileSync, unlinkSync } from 'node:fs';

// 버퍼 상태를 모니터링하는 래퍼
function monitorStream(stream, name) {
  const interval = setInterval(() => {
    const readable = stream.readableLength ?? 'N/A';
    const writable = stream.writableLength ?? 'N/A';
    const paused = stream.isPaused?.() ?? 'N/A';

    console.log(
      `[${name}] ` +
      `Readable: ${readable} bytes, ` +
      `Writable: ${writable} bytes, ` +
      `Paused: ${paused}`
    );
  }, 500);

  stream.on('end', () => clearInterval(interval));
  stream.on('finish', () => clearInterval(interval));
  stream.on('close', () => clearInterval(interval));

  return stream;
}

// 사용 예제
const inputUrl = new URL('./large-file.txt', import.meta.url);
const outputUrl = new URL('./output.txt', import.meta.url);

writeFileSync(inputUrl, Buffer.alloc(256 * 1024, 1));

const reader = monitorStream(
  createReadStream(inputUrl, { highWaterMark: 64 * 1024 }),
  'Reader'
);

const transform = monitorStream(
  new Transform({
    highWaterMark: 32 * 1024,
    transform(chunk, encoding, callback) {
      setTimeout(() => callback(null, chunk), 100); // 느린 변환
    }
  }),
  'Transform'
);

const writer = monitorStream(
  createWriteStream(outputUrl, { highWaterMark: 16 * 1024 }),
  'Writer'
);

reader.pipe(transform).pipe(writer);

writer.on('finish', () => {
  unlinkSync(inputUrl);
  unlinkSync(outputUrl);
});

// 출력 예시:
// [Reader] Readable: 0 bytes, Writable: N/A bytes, Paused: false
// [Transform] Readable: 16384 bytes, Writable: 32768 bytes, Paused: false
// [Writer] Readable: N/A bytes, Writable: 8192 bytes, Paused: N/A
