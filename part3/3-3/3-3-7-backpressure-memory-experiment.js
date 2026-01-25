/**
 * 3.3.2.3 배압 무시 시 메모리 증가 실험
 *
 * 배압 무시 vs 존중의 내부 버퍼 차이 측정
 *
 * 실행 방법:
 * node examples/part3/3-3/3-3-7-backpressure-memory-experiment.js
 */

import { Writable } from 'node:stream';

// 실험 1: 배압 무시
async function experimentWithoutBackpressure() {
  console.log('\n=== 배압 무시 ===');

  const slowWriter = new Writable({
    highWaterMark: 16 * 1024, // 16KB
    write(chunk, encoding, callback) {
      setTimeout(callback, 100);
    }
  });

  let maxBuffer = 0;
  const monitor = setInterval(() => {
    const current = slowWriter.writableLength;
    maxBuffer = Math.max(maxBuffer, current);
    console.log(`내부 버퍼: ${(current / 1024).toFixed(2)} KB`);
  }, 50);

  // 빠르게 100개 청크 쓰기 (반환값 무시)
  for (let i = 0; i < 100; i++) {
    slowWriter.write(Buffer.alloc(64 * 1024)); // 64KB
  }

  slowWriter.end();
  await new Promise(resolve => slowWriter.once('finish', resolve));
  clearInterval(monitor);

  console.log(`최대 버퍼: ${(maxBuffer / 1024 / 1024).toFixed(2)} MB`);
}

// 실험 2: 배압 존중
async function experimentWithBackpressure() {
  console.log('\n=== 배압 존중 ===');

  const slowWriter = new Writable({
    highWaterMark: 16 * 1024, // 16KB
    write(chunk, encoding, callback) {
      setTimeout(callback, 100);
    }
  });

  let maxBuffer = 0;
  const monitor = setInterval(() => {
    const current = slowWriter.writableLength;
    maxBuffer = Math.max(maxBuffer, current);
    console.log(`내부 버퍼: ${(current / 1024).toFixed(2)} KB`);
  }, 50);

  // 배압을 존중하며 쓰기
  for (let i = 0; i < 100; i++) {
    const canContinue = slowWriter.write(Buffer.alloc(64 * 1024)); // 64KB

    if (!canContinue) {
      // 배압 발생: drain 대기
      await new Promise(resolve => slowWriter.once('drain', resolve));
    }
  }

  slowWriter.end();
  await new Promise(resolve => slowWriter.once('finish', resolve));
  clearInterval(monitor);

  console.log(`최대 버퍼: ${(maxBuffer / 1024 / 1024).toFixed(2)} MB`);
}

// 실행
await experimentWithoutBackpressure();
await new Promise(resolve => setTimeout(resolve, 1000));
await experimentWithBackpressure();
