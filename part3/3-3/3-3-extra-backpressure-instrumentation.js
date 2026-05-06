/**
 * 예제 3.3.13 배압 이벤트 계측
 * 실행: node examples/part3/3-3/3-3-extra-backpressure-instrumentation.js
 */

import { pipeline } from 'node:stream/promises';
import { Readable, Transform, Writable } from 'node:stream';

// 배압 이벤트를 로깅하는 래퍼
function instrumentStream(stream, name) {
  if (stream.pause) {
    const originalPause = stream.pause.bind(stream);
    stream.pause = function() {
      console.log(`[${name}] PAUSED by backpressure`);
      return originalPause();
    };
  }

  if (stream.resume) {
    const originalResume = stream.resume.bind(stream);
    stream.resume = function() {
      console.log(`[${name}] RESUMED after drain`);
      return originalResume();
    };
  }

  return stream;
}

const source = instrumentStream(
  Readable.from(Array.from({ length: 100 }, (_, i) => Buffer.alloc(8 * 1024))),
  'Source'
);

const transform = instrumentStream(
  new Transform({
    highWaterMark: 16 * 1024,
    transform(chunk, encoding, callback) {
      setTimeout(() => callback(null, chunk), 50);
    }
  }),
  'Transform'
);

const destination = new Writable({
  highWaterMark: 8 * 1024,
  write(chunk, encoding, callback) {
    setTimeout(callback, 200);
  }
});

await pipeline(source, transform, destination);

// 출력 예시:
// [Transform] PAUSED by backpressure
// [Source] PAUSED by backpressure
// [Source] RESUMED after drain
// [Transform] RESUMED after drain
