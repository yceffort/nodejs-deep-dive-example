/**
 * 예제 3.3.12 배압 전파 모니터링
 * 실행: node examples/part3/3-3/3-3-12-backpressure-propagation.js
 */

import { Readable, Transform, Writable } from 'node:stream';

// 빠른 생산자
const fastProducer = new Readable({
  highWaterMark: 64 * 1024,
  read() {
    const chunk = Buffer.alloc(16 * 1024); // 16KB
    this.push(chunk);
  }
});

// 중간 변환 (보통 속도)
const middleTransform = new Transform({
  highWaterMark: 32 * 1024,
  transform(chunk, encoding, callback) {
    // 50ms 지연
    setTimeout(() => callback(null, chunk), 50);
  }
});

// 느린 소비자
const slowConsumer = new Writable({
  highWaterMark: 16 * 1024,
  write(chunk, encoding, callback) {
    // 200ms 지연
    setTimeout(callback, 200);
  }
});

// 체인 연결
fastProducer.pipe(middleTransform).pipe(slowConsumer);

// 배압 전파 모니터링
const monitor = setInterval(() => {
  console.log(
    `Producer paused: ${fastProducer.isPaused()}, ` +
    `Transform readable: ${middleTransform.readableLength}, ` +
    `Transform writable: ${middleTransform.writableLength}, ` +
    `Consumer buffer: ${slowConsumer.writableLength}`
  );
}, 100);

slowConsumer.on('finish', () => {
  clearInterval(monitor);
});

// 5초 후 종료
setTimeout(() => fastProducer.push(null), 5000);
